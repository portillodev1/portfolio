# Projetos Tasks

Execute com a skill `tlc-spec-driven` (ative pelo nome; se não ativar, PARE).
**Spec**: `.specs/features/projetos/spec.md` · **Design**: inline (sem `design.md`) · **Status**: Approved

## Test Coverage Matrix
> Guidelines found: `rules/tests.md`, `rules/implementation.md`, `AGENTS.md`. Lições: L-009, L-012, L-013.

| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
|---|---|---|---|---|
| Schema do conteúdo | unit | 1:1 com os ACs da tarefa, com o caminho do erro | `tests/unit/*.test.ts` | `scripts/test.sh` |
| Componentes (markup e ramos `null`/vazio) | unit | Todo ramo opcional, inclusive os que o JSON atual não tem | `tests/unit/components/*.test.ts` | `scripts/test.sh` |
| Seção montada (conteúdo, layout, clique, hover, a11y) | e2e | Todo AC de comportamento com o valor da spec, em 390px e 1440px, com `toBeVisible` | `tests/e2e/*.spec.ts` | `scripts/test.sh --e2e` |

## Gate Check Commands
| Gate Level | When to Use | Command |
|---|---|---|
| Quick | Tarefas só com unit | `scripts/verify.sh quick` |
| Full | Tarefas com e2e | `scripts/verify.sh full` |

## Design inline
- `Button.astro` ganha a prop opcional `describedBy`, que vira `aria-describedby` no `a`.
- `ProjectCard.astro` (`article`): props `projeto` e `index`; `h3` com `id="projeto-{index+1}"`; Tag
  `status`, `h3`, descrição, `ul` de Tags `stack`, `div` de links (GitHub primeiro, demo depois). O
  `::after` do 1º link cobre o card (`position: relative` no `article`); o link de demo fica acima dele.
- `Projects.astro` (`section#projetos`, `aria-labelledby="projetos-titulo"`): prop opcional `projetos`
  (padrão `content.projetos`); com `itens` vazio não renderiza nada.
- `NavBar.astro`: prop opcional `projetos` (padrão `content.projetos`); com `itens` vazio filtra o item
  `#projetos` das duas navs.
- Grade: `grid-template-columns: repeat(auto-fill, 24rem)` (384px) ≥ 1024px, uma coluna abaixo; gaps,
  paddings e raio só por token. Hover só em `@media (hover: hover) and (pointer: fine)`; transform
  desligado em `prefers-reduced-motion: reduce`.
- Grade com 4 cards (PROJ-19): o teste clona o card real 3 vezes no DOM e mede o 4º.

## Execution Plan
### Phase 1: Conteúdo e componentes
```
T1 → T2 → T3 → T4
```
### Phase 2: Seção
```
T5 → T6 → T7 → T8
```

## Task Breakdown
### T1: Textos dos links no conteúdo ✅
**What**: Bloco `ui.projeto` (`github`, `demo`) no `content.json` e no schema (PROJ-15).
**Where**: `src/content/content.json`, `src/lib/content.ts`
**Depends on**: None
**Tests**: unit
**Gate**: quick

### T2: Button com descrição acessível ✅
**What**: Prop `describedBy` vira `aria-describedby` no `a`; sem a prop, o atributo não existe (base do PROJ-12).
**Where**: `src/components/Button.astro`
**Depends on**: T1
**Tests**: unit
**Gate**: quick

### T3: ProjectCard ✅
**What**: Card com Tag `status` opcional, `h3`, descrição, stack opcional e links GitHub/demo com `aria-describedby` (PROJ-03..12).
**Where**: `src/components/ProjectCard.astro`
**Depends on**: T2
**Tests**: unit
**Gate**: quick

### T4: Nav sem projetos ✅
**What**: Com `projetos.itens` vazio, a nav desktop e a do menu mobile não têm `href="#projetos"`; com itens, têm (PROJ-14).
**Where**: `src/components/NavBar.astro`
**Depends on**: T3
**Tests**: unit
**Gate**: quick

### T5: Seção Projetos na Home ✅
**What**: `Projects.astro` depois de Experiência, com SectionHeader e os cards; nada com `itens` vazio; conteúdo visível, hierarquia e axe nos dois temas e nas duas larguras (PROJ-01..13, PROJ-25, PROJ-26).
**Where**: `src/components/Projects.astro`, `src/pages/index.astro`
**Depends on**: None (fase 1 concluída)
**Tests**: e2e
**Gate**: full

### T6: Layout da seção ✅
**What**: Grade de 3 colunas iguais com gap de 24px (384px em 1440px), 4º card na 2ª linha, uma coluna abaixo de 1024px, box do card, links em linha, espaços da seção, sem rolagem horizontal (PROJ-18..24).
**Where**: `src/components/Projects.astro`, `src/components/ProjectCard.astro`
**Depends on**: T5
**Tests**: e2e
**Gate**: full

### T7: Card clicável ✅
**What**: `::after` do link do GitHub cobre o card; o centro da descrição cai no link do GitHub e o centro do link de demo cai nele (PROJ-16, PROJ-17).
**Where**: `src/components/ProjectCard.astro`
**Depends on**: T6
**Tests**: e2e
**Gate**: full

### T8: Hover e press do card ✅
**What**: Hover com borda e `h3` accent, `translateY(-2px)` e seta `translate(2px, -2px)`; só cores com movimento reduzido; sem hover em toque; press `translateY(0) scale(0.99)` (PROJ-27..30).
**Where**: `src/components/ProjectCard.astro`
**Depends on**: T7
**Tests**: e2e
**Gate**: full
