# Fundação de UI (F1) Validation

**Verdict**: PASS ✅ (re-verificação, iteração 2 de 3: os 3 gaps da rodada anterior estão fechados; 26/26 ACs com evidência; sensor 11/11)
**Date**: 2026-12-02 · **Spec**: `.specs/features/fundacao-ui/spec.md` · **Verifier**: sub-agente independente (autor ≠ verificador)
**Diff range**: `e5a566b..0ceeec6` (12 commits de tarefa + `7e2d2e3` docs + fixes `631eaf4`, `0ceeec6`). T1–T12 marcadas ✅ em `tasks.md`.

## Gates (árvore real)
- `scripts/verify.sh quick` → `PASS verify quick`: types 0 erros/0 warnings, lint, format, tokens, design OK; unit **99 passed** (13 arquivos).
- `scripts/verify.sh full` → `PASS verify full`: quick + build + e2e **34 passed**, 0 failed, 0 skipped.
- Delta desde a rodada anterior: unit 83 → 99 (+16 casos de UI-09 e microcopy, −1 caso antigo); e2e 33 → 34 (+1 UI-23). Os fixes só adicionam testes (`git diff --stat 35aec9d HEAD`: `content.test.ts`, `a11y.spec.ts`); nenhum código de produção mudou e nenhuma asserção foi enfraquecida.

## Gaps da iteração 1, re-checados
| Gap | Fix | Evidência | Resultado |
|---|---|---|---|
| UI-09 só cobria `ui.menu_abrir` (M19) | `631eaf4` | `tests/unit/content.test.ts:25-50` – `it.each` sobre 16 caminhos (`pular` … `rodape.email`, inclusive `nav.0.label/href`), `toThrow(new RegExp('ui\\.<caminho>:'))` | ✅ fechado |
| Microcopy lida de `content.json` (M24) | `631eaf4` | `tests/unit/content.test.ts:52-71` – `expect(parseContent(clone()).ui).toEqual({... menu_fechar: 'Fechar menu', cv_longo: 'Baixar CV (PDF)', nova_aba: '(abre em nova aba)' ...})`; literais conferem um a um com a tabela de Assumptions (`spec.md:17`) | ✅ fechado |
| UI-23 não media o painel aberto | `0ceeec6` | `tests/e2e/a11y.spec.ts:96-113` – abre o menu em 390px, `expect(targets).toHaveLength(5)`, `expect(small).toEqual([])` | ✅ fechado |

## Spec-Anchored Acceptance Criteria
Linhas de UI-01..08, 10..15, 17..22, 24..26 conferidas de novo; os arquivos não mudaram desde `35aec9d`, então as citações seguem válidas.

| AC | Saída definida na spec | `file:line` – asserção | Resultado |
|---|---|---|---|
| UI-01 | 20×20, `stroke-width="1.75"`, `currentColor`, `aria-hidden` | `tests/unit/components/Icon.test.ts:29-33` – `toContain('stroke-width="1.75"')` | ✅ |
| UI-02 | `<a>` com href/label, ícone após texto | `tests/unit/components/Button.test.ts:25-26,34` | ✅ |
| UI-03 | `_blank`, `rel="noopener"`, oculto "(abre em nova aba)" | `Button.test.ts:51-54` – `toContain('rel="noopener"')`, regex `\(abre em nova aba\)` | ✅ |
| UI-04 | atributo `download` | `Button.test.ts:73` – `toMatch(/\sdownload(=""\|\s\|>)/)` | ✅ |
| UI-05 | nome acessível = label | `tests/unit/components/IconButton.test.ts:21` – `toContain('aria-label="Abrir menu"')` | ✅ |
| UI-06 | 3 variantes; ponto `aria-hidden` | `tests/unit/components/Tag.test.ts:24-27,38` | ✅ |
| UI-07 | `h2`, descrição só se passada | `tests/unit/components/SectionHeader.test.ts:15-16,21-22,33-34` | ✅ |
| UI-08 | `aria-current="true"` | `tests/unit/components/NavLink.test.ts:25,30` | ✅ |
| UI-09 | erro cita `ui.<chave>` para toda chave | `tests/unit/content.test.ts:44-50` – `toThrow(/ui\.<leaf>:/)` ×16 | ✅ |
| UI-10 | `dark`, `localStorage "dark"`, `aria-pressed="true"`, "Ativar modo claro" | `tests/e2e/theme.spec.ts:19-22` + literal fixado em `content.test.ts:65` | ✅ |
| UI-11 | `light`, `"light"`, `aria-pressed="false"`, "Ativar modo escuro" | `theme.spec.ts:34-37` + `content.test.ts:64` | ✅ |
| UI-12 | tema mantido após reload | `theme.spec.ts:46-50` | ✅ |
| UI-13 | botão de tema invisível sem JS | `theme.spec.ts:59-60` – `toBeHidden()` | ✅ |
| UI-14 | ≥1024: wordmark, 4 links em "Principal", tema, "Baixar CV" com `cv_pdf` + `download`, sem menu | `tests/e2e/navbar.spec.ts:22-42` | ✅ |
| UI-15 | <1024: `aria-expanded="false"`, `aria-controls`, sem os 4 links | `navbar.spec.ts:65-76` | ✅ |
| UI-16 | painel com 4 links + "Baixar CV (PDF)", `aria-expanded="true"`, nome "Fechar menu" | `navbar.spec.ts:83-95` – `toHaveAccessibleName(ui.menu_fechar)`; valor fixado em `content.test.ts:67` | ✅ |
| UI-17 | Esc fecha e foco volta | `navbar.spec.ts:106-109` – `toBeFocused()` | ✅ |
| UI-18 | link do painel fecha | `navbar.spec.ts:118-119` | ✅ |
| UI-19 | sem JS, <1024: 4 links visíveis | `navbar.spec.ts:151-155` | ✅ |
| UI-20 | topo em 0 após rolar 800px | `navbar.spec.ts:54,131` – `boundingBox().y` `toBe(0)` | ✅ |
| UI-21 | assinatura; GitHub/LinkedIn nova aba; `mailto:` | `tests/unit/components/Footer.test.ts:25,31-38,44-45` | ✅ |
| UI-22 | ordem de foco desktop | `tests/e2e/a11y.spec.ts:59-69` – `toHaveAccessibleName(name)` por Tab | ✅ |
| UI-23 | ≥44×44 em header/footer, 390 e 1440, inclusive painel aberto | `a11y.spec.ts:79-92` e `a11y.spec.ts:103-112` – `small` `toEqual([])` | ✅ |
| UI-24 | 0 violações axe 1440/390, 2 temas, menu aberto | `a11y.spec.ts:25-49` – `toEqual([])` | ✅ |
| UI-25 | cor/curva literal → `quick` sai 1 com `FAIL [design]` | `tests/unit/check-design.test.ts:53-55`; `tests/unit/verify.test.ts:71-77` | ✅ |
| UI-26 | reduce: painel aberto `transform: none` | `navbar.spec.ts:139-142` – `toBe('none')` | ✅ |

## Discrimination Sensor (worktree isolada em `HEAD`, `node_modules` por symlink, build antes de cada mutante e2e)
| # | Mutação | Killed por |
|---|---|---|
| M19 | `src/lib/content.ts:92` `nova_aba: text.optional()` | ✅ `content.test.ts:44` (ui.nova_aba) |
| M24 | `content.json:249` `menu_fechar` → "Fechar" | ✅ `content.test.ts:52` |
| M25 | `content.ts:93` `rodape.email: text.optional()` (novo) | ✅ `content.test.ts:44` (ui.rodape.email) + `astro check` |
| M26 | `content.json:245` `cv_longo` → "Baixar currículo" (novo) | ✅ `content.test.ts:52` |
| M27 | `NavBar.astro` links de `.panel-links` com 30px de altura (novo; só dentro de `#menu-mobile`) | ✅ `a11y.spec.ts:96` (UI-23) |
| M28 | `NavBar.astro:45` `data-label-close="Fechar"` fixo no componente (novo) | ✅ `navbar.spec.ts:79` (UI-16) |
| M01 | ThemeToggle não grava `localStorage` (regressão) | ✅ `theme.spec.ts:10,25,40` |
| M04 | Esc não devolve foco (regressão) | ✅ `navbar.spec.ts:98` |
| M07 | header `sticky` → `relative` (regressão) | ✅ `navbar.spec.ts:45,122` |
| M20 | sensor de design aceita `rgb(` (regressão) | ✅ `check-design.test.ts` (2 casos UI-25) |
| M21 | e-mail do Footer marcado `external` (regressão) | ✅ `Footer.test.ts` (UI-21) |

**Result**: 11/11 killed - PASS ✅. Isolamento: `git worktree remove --force` + `git worktree prune`; `git status --porcelain` da árvore real igual ao baseline (`M .specs/LESSONS.md`, `M .specs/lessons.json`, `?? .specs/features/fundacao-ui/validation.md`).

## Code Quality
Os fixes mexem só em testes; seletores por papel/nome (`rules/tests.md`); todo caso novo cita UI-09 ou UI-23. Ponto menor, não bloqueante: `a11y.spec.ts:99` usa o literal `'Abrir menu'` em vez de `ui.menu_abrir`, coerente com a microcopy fixada. ✅

## Remaining gaps
Nenhum bloqueante. Lições: PASS limpo, nenhuma lição nova (as da iteração 1 seguem em `.specs/lessons.json`).

## Next steps
Feature pronta para fechar (spec traceability UI-01..UI-26 → Verified).
