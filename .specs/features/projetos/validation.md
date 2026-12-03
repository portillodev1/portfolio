# Validation: Projetos (F5) – PASS

**Verdict:** PASS (re-verificação, iteração 1 de 3)
**Resumo:** 30/30 ACs têm evidência `file:line` com o valor da spec; gate full verde; sensor 14/14 não equivalentes
mortos (M9 equivalente). M14 e M15, que sobreviveram na iteração 0, morrem com o teste novo de `aac1f0f`.
**Date**: 2026-12-03 · **Spec**: `.specs/features/projetos/spec.md` · **Verifier**: sub-agente independente (autor ≠ verificador)
**Diff range**: `main..HEAD` = `9360697..aac1f0f`; feature `8df3242..aac1f0f` (T1 `8df3242`, T2 `bffb071`, T3 `93ec76d`,
T4 `0bf0153`, T5 `c6f83b8`, T6 `3a1e11e`, T7 `ec1ab08`, T8 `3e9ebf6`; fix do gap 1 `aac1f0f`, só
`tests/unit/components/Projects.test.ts`); `f4ee438`/`ee3858d` só spec. T1–T8 ✅ em `tasks.md`.

## Histórico
- It. 0 (`3e9ebf6`): FAIL. M14 (ordem invertida) e M15 (`index={0}`) sobreviveram: nenhum teste montava `Projects` com 2+ projetos.
- It. 1 (`aac1f0f`): teste novo com 3 projetos de nomes distintos; `src/` intocado desde `3e9ebf6`. M14 e M15 mortos.

## Gate (worktree temporária em `aac1f0f`, mesmo commit da árvore real)
- `scripts/verify.sh full` → `PASS verify full`, exit 0: types, lint, format, tokens, design OK; unit **176 passed**
  (23 arquivos); build + e2e **169 passed**, 0 failed, 0 skipped.
- Antes (validação F4): unit 153, e2e 125 → +23 unit, +44 e2e. Nenhum teste apagado, pulado ou enfraquecido.

## Spec-Anchored Acceptance Criteria
`e2e` = `tests/e2e/projetos.spec.ts` (PROJ-01..12/25 em 390 e 1440); `uC` = `tests/unit/components/ProjectCard.test.ts`;
`uP` = `…/Projects.test.ts`; `uN` = `…/NavBar.test.ts`; `uB` = `…/Button.test.ts`; `uS` = `tests/unit/content.test.ts`;
`a11y` = `tests/e2e/a11y.spec.ts`.

| AC | Saída definida na spec | `file:line` – asserção | Resultado |
|---|---|---|---|
| 01 | irmão seguinte de `#experiencia`; `aria-labelledby` = id do h2 | e2e:49 `expect(next).toBe('projetos')`; e2e:52 `toHaveAttribute('aria-labelledby', h2Id)` | ✅ |
| 02 | rótulo, h2 `titulo`, descrição | e2e:59-61 `toHaveText(projetos.titulo)`, `getByText(rotulo/descricao).toBeVisible()` | ✅ |
| 03 | 1 article por item, ordem do JSON, h3 `.t-display-m` | e2e:68 `toHaveCount`, :70 `toHaveText(nomes)`, :73 `toHaveClass(/t-display-m/)`; uC:46-50; uP:30 `toHaveLength(3)`, uP:34 `h3?.[2]).toBe(nomes[i])` | ✅ |
| 04 | Tag status 1º elemento, antes do h3 | e2e:86-87 `:first-child` `toHaveClass(/status/)`, `toHaveText(status)`; uC:58-59 | ✅ |
| 05 | sem Tag status com `null` | uC:65 `some(status)).toBe(false)` | ✅ |
| 06 | `.t-body-m`, `--color-text-secondary`, depois do h3 | e2e:99-100 `toHaveClass`, `toBe(secondary)`, :105 `after).toBe(true)`; uC:72-73 | ✅ |
| 07 | `ul`/`li` Tag stack, ordem, gap 8px, quebra | e2e:116 `toHaveText(stack)`, :122 `{rowGap:'8px',columnGap:'8px',wrap:'wrap'}`; uC:79-84 | ✅ |
| 08 | sem `ul` com stack vazio | uC:91 `not.toMatch(/<ul\b/)` | ✅ |
| 09 | Ghost, texto, href, seta, `_blank`, `noopener`, `nova_aba` oculto | e2e:129-133; uC:97-103 `classes).toContain('ghost')`, `ARROW_UP_RIGHT`, `visually-hidden` | ✅ |
| 10 | demo depois do GitHub, mesmos atributos | uC:110-118 `links[1]` texto, href, ghost, target, rel, seta | ✅ |
| 11 | sem demo com `null` | uC:124-126 `toHaveLength(1)`; e2e:144-145 | ✅ |
| 12 | `aria-describedby` = id do h3 do card | uC:137-139 `toEqual([id, id])` (index 0 e 2); e2e:134 `toHaveAccessibleDescription(nome)`; uB:82,86; uP:33 `h3?.[1]).toBe(projeto-${i + 1})`, uP:38 `describedBy).toEqual([id, id])` por card | ✅ |
| 13 | sem `section#projetos` com itens vazio | uP:14-16 `html.trim()).toBe('')`; uP:21 | ✅ |
| 14 | nav desktop e mobile sem `#projetos` | uN:26 `toEqual(['#sobre','#experiencia','#contato'])` nas 2 navs; uN:33 | ✅ |
| 15 | erro cita o caminho | uS:68 `toThrow(ui.<leaf>:)` para `projeto`, `projeto.github`, `projeto.demo`; uS:75 | ✅ |
| 16 | centro da descrição → link do GitHub | e2e:407-408 `el === target).toBe(true)` (390, 1440) | ✅ (desvio aceito, ver Gaps 3) |
| 17 | centro do demo → link de demo | e2e:421-422 `el.contains(target)).toBe(true)` | ✅ |
| 18 | 3 colunas iguais, gap 24, 384px em 1440, borda esquerda | e2e:202-208 `x).toBe(content.x)`, `width).toBe(384)`, gaps `toBe(24)`; e2e:218-225 (1024px) | ✅ |
| 19 | 4º card na 2ª linha, 1ª coluna | e2e:234-235 `x).toBe(all[0].x)`, `y - max(bottom)).toBe(24)` | ✅ |
| 20 | < 1024px largura do conteúdo, 24px | e2e:247-250 (390 e 1023) | ✅ |
| 21 | padding 32, gap 20, borda 1px token, raio md, fundo bg-page | e2e:287-301 `toEqual({padding:['32px'…],…})`, `gaps).toEqual(…20)` (390, 1440) | ✅ |
| 22 | links em linha, 24px, quebra, depois da stack, no fundo | e2e:322-323 `{display:'flex',direction:'row',gap:'24px',wrap:'wrap'}`, `toBe(20)`; e2e:339-341 `toBe(33)`, `heights.size).toBe(1)` | ✅ |
| 23 | padding 128/80, cabeçalho 64/40, borda 0px | e2e:356 `{top:pad,bottom:pad,border:'0px'}`, :360 `toBe(gap)` | ✅ |
| 24 | sem rolagem horizontal em 390 | e2e:370 `scrollWidth).toBe(clientWidth)` | ✅ |
| 25 | 1 h2, 1 h3 por projeto dentro do article | e2e:153-160 | ✅ |
| 26 | axe zero na seção, claro/escuro, 390/1440 | a11y:72-73 `axeViolations(page,'#projetos')).toEqual([])` | ✅ |
| 27 | hover fino: borda/h3 accent, `translateY(-2px)`, 200ms ease-out; toque não reage | e2e:467-475 `{duration:'0.2s',easing:easeOut}`, `matrix(1, 0, 0, 1, 0, -2)`; e2e:499-509 | ✅ |
| 28 | seta `translate(2px, -2px)` | e2e:489 `matrix(1, 0, 0, 1, 2, -2)` (2 links) | ✅ |
| 29 | movimento reduzido: só cores | e2e:522-525 cores accent, `transform).toBe('none')` | ✅ |
| 30 | `:active` `translateY(0) scale(0.99)`, 120ms ease-out | e2e:543-544 `{duration:'0.12s',…}`, `matrix(0.99, 0, 0, 0.99, 0, 0)` | ✅ (curva por transitividade com e2e:467) |

## Discrimination Sensor
Worktree temporária (`git worktree add … HEAD`, `node_modules` por symlink), e2e em sequência na porta 4329.
Baseline `git status --porcelain` vazio; depois de `git worktree remove --force`, vazio de novo.

| # | Arquivo | Mutação | Testes | Resultado |
|---|---|---|---|---|
| M1 | `ProjectCard.astro:117` | `inset: -100vmax` → `0` (sem área estendida) | PROJ-16 | ✅ morto |
| M2 | `ProjectCard.astro:126` | guarda `(hover: hover) and (pointer: fine)` → `all` | PROJ-27 toque | ✅ morto |
| M3 | `ProjectCard.astro:129` | `translateY(-2px)` → `-1px` | PROJ-27 | ✅ morto |
| M4 | `ProjectCard.astro:157-161` | remove `transform: none` do reduced-motion | PROJ-29 | ✅ morto |
| M5 | `ProjectCard.astro:42` | remove `describedBy` do link do GitHub | PROJ-12 | ✅ morto |
| M6 | `ProjectCard.astro:44` | `projeto.demo &&` → `!== undefined` (demo com `null`) | PROJ-11 | ✅ morto |
| M7 | `Projects.astro:44` | gap `--space-6` → `--space-4` | PROJ-18/19/20 | ✅ morto |
| M8 | `NavBar.astro:17` | nunca filtra `#projetos` | PROJ-14 | ✅ morto |
| M9 | `ProjectCard.astro:121-123` | remove `z-index: 1` do demo | PROJ-17 | ➖ equivalente |
| M10 | `ProjectCard.astro:144` | remove `transition-duration: 120ms` | PROJ-30 | ✅ morto |
| M11 | `ProjectCard.astro:105` | remove `margin-top: auto` | PROJ-22 | ✅ morto |
| M12 | `Projects.astro:15` | `length > 0` → `>= 0` | PROJ-13 | ✅ morto |
| M13 | `ProjectCard.astro:117` | `z-index: 2` na área do GitHub (cobre o demo) | PROJ-17 | ✅ morto |
| M14 | `Projects.astro:24` | `itens.map` → `[...itens].reverse().map` | todo PROJ- unit | ✅ morto (it. 1; uP:24) |
| M15 | `Projects.astro:25` | `index={index}` → `index={0}` (ids duplicados) | todo PROJ- unit | ✅ morto (it. 1; uP:24) |

M9 é equivalente: o Ghost tem `position: relative` (`Button.astro:76`) e o demo vem depois no DOM, então já pinta
acima do `::before` do GitHub; M13 prova que PROJ-17 discrimina a sobreposição. Placar: 14/14 não equivalentes mortos.
Na it. 1, M14 e M15 rodaram de novo numa worktree nova em `aac1f0f`; baseline de `git status --porcelain` igual depois.

## Gaps restantes (ranqueados; nenhum bloqueia)
1. **Minor – `z-index: 1` redundante** (`ProjectCard.astro:121-123`, M9). Não é teste fraco; manter como defesa ou remover.
2. **Minor (doc, dono decide) – desvio da spec no AC 16.** A spec diz `::after`; o código usa `::before` com
   `SPEC_DEVIATION` (`ProjectCard.astro:110-113`) porque o `::after` do Ghost é o sublinhado. O comportamento do AC
   (alvo do clique) está provado e M1 morre. Aceito; o texto do AC 16 e do "Design inline" de `tasks.md` segue `::after`.
3. **Minor (doc, dono decide) – "Design inline" defasado.** `tasks.md` pede `repeat(auto-fill, 24rem)`; o código usa
   `repeat(3, minmax(0, 1fr))`, que cumpre o AC 18 em 1024px (24rem não caberia). A spec manda; só o texto diverge.
4. **Info – PROJ-30** compara a curva do press com a de `border-color`, que e2e:467 fixa em `--ease-out`. 120ms é literal
   sem token (comentado em `ProjectCard.astro:141`); o gate `design` só barra cor e curva.

## Code Quality
Mínimo e cirúrgico (5 arquivos de `src/`, sem dependência nova); espaço, cor, raio e duração por token (exceto os 120ms, Gap 5);
seletores por papel; e2e contra o build; seção nova no `a11y.spec.ts` (claro e escuro). Guias: `rules/tests.md`, `AGENTS.md`.

## Próximo passo
Feature pronta para UAT e PR. Rastreabilidade: PROJ-01..30 → Verified. Gaps 2 e 3 de documentação ficam com o dono.
