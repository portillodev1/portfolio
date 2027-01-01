# Validation: Contato (F6) – PASS

**Verdict:** PASS (iteração 0)
**Resumo:** 20/20 ACs têm evidência `file:line` com o valor da spec; gate full verde; todos os defeitos não
equivalentes que quebram um AC morreram. Restam 4 observações menores, nenhuma bloqueia.
**Date**: 2026-12-31 · **Spec**: `.specs/features/contato/spec.md` · **Verifier**: sub-agente independente (autor ≠ verificador)
**Diff range**: `a58a04a..9a186ce` (`61d729d` só spec; `9a186ce` código e testes). Sem `tasks.md`: a spec cita uma só tarefa, T1.

## Gate (worktree `feat/contato` em `9a186ce`)
- `scripts/verify.sh full` → `PASS verify full`, exit 0: types, lint, format, tokens, design OK; unit **184 passed**
  (24 arquivos); build da Vercel conferido + build Node; e2e **198 passed**, 0 failed, 0 skipped.
- Base `a58a04a`: unit 182, e2e 170 → +2 unit, +28 e2e. O diff de `tests/` não remove nenhuma linha.

## Spec-Anchored Acceptance Criteria
`e2e` = `tests/e2e/contato.spec.ts`; `a11y` = `tests/e2e/a11y.spec.ts`; `uS` = `tests/unit/content.test.ts`.

| AC | Saída definida na spec | `file:line` – asserção | Resultado |
|---|---|---|---|
| 01 | logo depois de `#projetos`, último do `main`; `aria-labelledby` = id do h2 | `tests/e2e/contato.spec.ts:57` `expect(ids).toEqual(['contato','contato'])`; e2e:60 `toHaveAttribute('aria-labelledby', h2Id)` | ✅ |
| 02 | rótulo, h2 `titulo`, descrição | e2e:67-69 `toHaveText(contato.titulo)`, `getByText(rotulo/descricao).toBeVisible()` | ✅ |
| 03 | `pessoa.email` em link `mailto:`, sem `target` | e2e:74-76 `toHaveAttribute('href', MAILTO)`, `not.toHaveAttribute('target')` | ✅ |
| 04 | 3 links: Primary "Enviar e-mail" (mail), Ghost LinkedIn, Ghost GitHub (seta) | e2e:85 `toHaveCount(3)`; e2e:89-90 nome e variante por posição; e2e:93-101 `points` do ícone | ✅ |
| 05 | `mailto:` + e-mail, sem `target` | e2e:108-109 | ✅ |
| 06 | href, `_blank`, `noopener`, `nova_aba` oculto | e2e:121-124 | ✅ |
| 07 | URL `#contato`; h2 na viewport e abaixo do header (1440 e menu em 390) | e2e:136 `toHaveURL(/#contato$/)`; e2e:138 `toBeInViewport()`; e2e:139 `y >= bottom(header)` | ✅ |
| 08 | erro cita o caminho | `tests/unit/content.test.ts:81` `toThrow(/ui\.contato\.email/)` | ✅ |
| 09 | sem `tel:` | e2e:145-146 `toHaveCount(4)`, `a[href^="tel:"]` `toHaveCount(0)` | ✅ |
| 10 | `.t-display-m` ≥ 1024px; `.t-heading` abaixo | e2e:167 `typography(email)).toEqual(classTypography(name))` em 1440, 1024, 1023 e 390 | ✅ |
| 11 | `--color-text-primary` | e2e:176 `toHaveCSS('color', primary)` | ✅ |
| 12 | em linha, 24px | e2e:184-187 `y` iguais, `toBeCloseTo(24, 1)` (1440, 1024) | ✅ |
| 13 | empilhados, 8px, Primary na largura do conteúdo | e2e:198-203 `width).toBe(content.width)`, `toBeCloseTo(8, 1)` (1023, 390) | ✅ |
| 14 | 64px em 1440, 40px em 390 | e2e:220-221 `toBeCloseTo(gap, 1)` | ✅ |
| 15 | padding 128/80px, `border-top-width` 0px | e2e:226 `toEqual({top:pad,bottom:pad,border:'0px'})` | ✅ |
| 16 | ≥ 44×44px em 390 e 1440 | e2e:236-240 `toHaveLength(4)`, `toBeGreaterThanOrEqual(44)` | ✅ |
| 17 | sem rolagem horizontal em 390 | e2e:251 `scrollWidth).toBe(clientWidth)` | ✅ |
| 18 | 1 h2, 0 h3 | e2e:151-152 | ✅ |
| 19 | axe zero, claro/escuro, 390/1440 | `tests/e2e/a11y.spec.ts:84` `axeViolations(page,'#contato')).toEqual([])` | ✅ |
| 20 | sem JS: e-mail e 3 links | e2e:260-262 (`javaScriptEnabled: false`) | ✅ |

## Discrimination Sensor
Cópia temporária em `/tmp` (`git archive 9a186ce` + cópia de `node_modules`). Cada mutação: unit, build e e2e de
`contato.spec` + `a11y.spec`. Controle sem mutação: 55 passed. Worktree real intocada. `C` = `src/components/Contact.astro`.

| # | Arquivo | Mutação | Resultado |
|---|---|---|---|
| M1 | C | troca a ordem LinkedIn/GitHub | ✅ morto (CONT-04) |
| M2 | C | href do LinkedIn = GitHub | ✅ morto (CONT-06) |
| M3 | C | `target="_blank"` no link do e-mail | ✅ morto (CONT-03) |
| M4, M5 | C | breakpoint 1024 → 1100; → 1023 | ✅ mortos (CONT-10/12; CONT-10/13) |
| M6, M7 | C | gap desktop `space-5`; gap mobile `space-3` | ✅ mortos (CONT-12; CONT-13) |
| M8, M9 | C | padding vertical errado; borda superior de 1px | ✅ mortos (CONT-15) |
| M10, M11 | C | cor `text-secondary`; sem `line-height` de display-m | ✅ mortos (CONT-10/11) |
| M12 | C | e-mail sem `min-height: 44px` | ✅ morto (CONT-16) |
| M13 | `src/lib/content.ts` | `ui.contato.email` opcional | ✅ morto (CONT-08) |
| M14 | `src/pages/index.astro` | Contato antes de Projetos | ✅ morto (CONT-01) |
| M15 | C | "Enviar e-mail" sem `full` | ✅ morto (CONT-13) |
| M16 | C | `scroll-margin-top: -250px` | ➖ equivalente: o fim da página limita a rolagem, h2 segue visível |
| M16b, c | C | h2 rolado para fora por cima; por baixo da viewport | ✅ mortos (CONT-07, e2e:138) |
| M16d | C | h2 na viewport, mas sob o header | ✅ morto (CONT-07, e2e:139) |
| M17 | C | link `tel:` extra | ✅ morto (CONT-09) |
| M18 | C | seção oculta sem JS | ✅ morto (CONT-20) |
| M19 | C | "Enviar e-mail" sem `mailto:` | ✅ morto (CONT-05) |
| M20 | C | e-mail sublinhado | ⚠️ sobreviveu: fora dos ACs (Gap 1) |
| M21 | C | `overflow-wrap: anywhere` → `white-space: nowrap` | ⚠️ sobreviveu: fora dos ACs (Gap 2) |

Placar: 21 mortos, 1 equivalente (M16), 2 sobreviventes fora dos ACs (M20, M21).

## Visual e acessibilidade (Chromium, build Node, medição manual)
- **Prévia × build, pixel a pixel, 2x, claro e escuro.** 1440px: só muda o link "Contato" da nav, ativo na prévia
  (NavLink ativo é F7). 390px: só muda a largura do e-mail, cerca de 2,5px menor (Gap 3).
- **Foco por Tab:** nos 4 links, nos 2 temas e nas 2 larguras, anel sólido de 2px com offset de 2px; ordem igual à visual.
- **320px:** e-mail inteiro em uma linha (269px em 280px), sem rolagem horizontal.
- **Zoom de 200%** (viewport CSS pela metade: 720, 640 e 512px): sem rolagem horizontal. Só texto a 200%: ver Gap 4.

## Gaps restantes (ranqueados; nenhum bloqueia)
1. **Minor – "sem sublinhado" sem teste** (`src/components/Contact.astro:63`, M20). Está nas Assumptions, não em um AC.
2. **Minor – quebra do e-mail sem teste** (`src/components/Contact.astro:62`, M21). Não afeta o e-mail atual em 320px.
3. **Cosmetic – e-mail em 390px** usa o `letter-spacing` de `.t-heading` (-0.005em); a prévia parece usar 0. O código segue a classe do AC 10.
4. **Info, anterior à feature – texto a 200%** (`font-size` da raiz) faz a página rolar na horizontal, com a mesma largura
   com ou sem `#contato`; nenhum elemento da seção transborda. Candidato à F7.

## Code Quality
Só os 7 arquivos de código, conteúdo e teste necessários, mais a spec; sem dependência, token, rule ou doc alterado. Textos do
`content.json`, schema no mesmo commit, estilos por token, `Button` e `SectionHeader` reusados. Fora de escopo ausente:
formulário, telefone, "Copiar e-mail" e CV. Commits sem atribuição a IA. Guias: `rules/tests.md`, `rules/implementation.md`.

## Próximo passo
Pronta para UAT e PR. Rastreabilidade: CONT-01..20 → Verified (a spec não foi alterada pelo Verifier).
