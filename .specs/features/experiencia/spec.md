# Experiência Specification

## Problem Statement
O recrutador quer ver o que o Gabriel entregou em cada empresa, com número quando há. Hoje o link
"Experiência" da nav aponta para `#experiencia`, que não existe, e as 4 empresas e 9 entregas não aparecem.

## Goals
- [ ] `#experiencia` mostra N empresas com N entregas, métrica ou número de ordem; `verify.sh full` sai 0.

## Out of Scope
| Feature | Reason |
|---|---|
| Entrada do SectionHeader, NavLink ativo, esconder "Também" no mobile | F7 (`polimento`); "Também" só sai se a página ficar longa demais (handoff) |

## Assumptions & Open Questions
| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Rótulos do `dl` | Novo bloco `ui.entrega` no `content.json`: `problema` "Problema", `acao` "O que fiz", `resultado` "Resultado" | Os 3 textos estão no handoff, mas não no `content.json`; microcopy fica em `ui` (AD-007) | y |
| Linha de período e modelo | `periodo` + " · " + `modelo`, numa linha só | O handoff junta os dois em `.t-caption`; " · " já separa rótulo e curso no site | y |
| `<time>` no período | Cada data "mmm aaaa" do `periodo` vira `<time datetime="AAAA-MM">`; o que não casar fica texto puro | `<time>` sem `datetime` exige data válida no texto, e "jan 2026" não é | y |
| Ordem das entregas | Com `metrica` primeiro; dentro de cada grupo, a ordem do JSON | Handoff, seção 5 | y |
| Número de ordem | Posição da entrega na lista já ordenada, com 2 dígitos ("01", "02") | Handoff: "o número de ordem com dois dígitos" | y |
| Borda, padding e breakpoint | Sem borda própria (cada empresa tem a sua); padding `--layout-section-padding`; cabeçalho→empresas `--layout-section-gap`; desktop ≥ 1024px | Mesmo padrão da F3; o handoff não pede borda na seção | y |

**Open questions:** none - all resolved or logged above.

## User Stories

### P1: Seção e empresas ⭐ MVP
**User Story**: Como recrutador, quero ver cada empresa com cargo, período e contexto.
1. The página SHALL renderizar, logo depois de `#sobre` no `main`, uma `section` com `id="experiencia"` e `aria-labelledby` igual ao `id` do seu `h2`.
2. The seção SHALL renderizar o SectionHeader com `rotulo`, `h2` com `titulo` e a descrição `descricao`.
3. The seção SHALL renderizar um `article` por item de `empresas`, na ordem do JSON, cada um com um `h3` `.t-display-m` com `empresa`.
4. The cabeçalho da empresa SHALL mostrar `cargo` em `.t-body-m`.
5. The cabeçalho da empresa SHALL mostrar o texto `periodo` + " · " + `modelo` em `.t-caption` na cor `--color-text-secondary`.
6. WHEN uma data do `periodo` segue "mmm aaaa" THEN ela SHALL ficar num `<time>` com `datetime` "AAAA-MM" (ex.: "jan 2026" → "2026-01").
7. IF uma data do `periodo` não segue "mmm aaaa" THEN ela SHALL aparecer como texto, fora de `<time>`.
8. WHERE `contexto` não é `null` the cabeçalho SHALL mostrar `contexto` em `.t-body-s` na cor `--color-text-secondary`.
9. IF `contexto` é `null` THEN o cabeçalho SHALL não ter elemento de contexto.
10. WHERE `tambem` não é `null` the empresa SHALL mostrar `tambem` em `.t-body-s` `--color-text-secondary`, depois da lista de entregas.
11. IF `tambem` é `null` THEN a empresa SHALL não ter a linha "Também".

### P1: Entregas ⭐ MVP
**User Story**: Como recrutador, quero ver problema, ação e resultado de cada entrega, com o número na frente.
12. The empresa SHALL listar as entregas num `ul`, um `li` por entrega: primeiro as com `metrica`, depois as sem, cada grupo na ordem do JSON.
13. WHERE a entrega tem `metrica` the número SHALL ser a `metrica` em `.t-metric` na cor `--color-text-accent`.
14. WHERE a entrega não tem `metrica` the número SHALL ser a posição dela na lista com 2 dígitos ("02") em `.t-label` `--color-text-secondary`.
15. The entrega SHALL ter um `h4` `.t-heading` com `titulo`.
16. The entrega SHALL ter um `dl` com os pares, nessa ordem, `ui.entrega.problema`/`problema`, `ui.entrega.acao`/`acao` e `ui.entrega.resultado`/`resultado`; `dt` em `.t-label` `--color-text-secondary` e `dd` em `.t-body-m`.
17. IF `problema` é `null` THEN o `dl` SHALL não ter o par de Problema.

### P1: Layout e qualidade
**User Story**: Como recrutador, quero ler as entregas no desktop e no celular, com a seção coberta pelos sensores.
18. WHILE a largura é ≥ 1024px o `article` SHALL ter o cabeçalho com 320px à esquerda e a lista de entregas a 64px dele; WHILE < 1024px, uma coluna com 24px entre os dois.
19. The `article` SHALL ter borda superior de 1px `--color-border-strong` e padding-top de 40px (≥ 1024px) ou 32px (< 1024px); os `article` SHALL ficar a 64px (≥ 1024px) ou 40px (< 1024px) um do outro.
20. The `li` da entrega SHALL ter borda superior de 1px `--color-border-default` e padding vertical de 32px (≥ 1024px) ou 24px (< 1024px).
21. WHILE a largura é ≥ 1024px o número SHALL ocupar uma coluna de 176px a 32px do conteúdo; WHILE < 1024px, número e conteúdo SHALL ficar empilhados a 16px.
22. WHILE a largura é ≥ 1024px cada `dt` SHALL medir 112px, com o `dd` ao lado a 16px; WHILE < 1024px, `dd` SHALL ficar abaixo do `dt` a 4px.
23. The seção SHALL ter padding vertical de 128px (1440px) ou 80px (390px), e o cabeçalho SHALL ficar a 64px (1440px) ou 40px (390px) do primeiro `article`.
24. WHILE a largura é 390px a página SHALL não ter rolagem horizontal.
25. The seção SHALL ter 1 `h2`, um `h3` por empresa e um `h4` por entrega, cada `h4` dentro do `article` da sua empresa.
26. The página SHALL ter zero violações do axe na seção, nos temas claro e escuro, em 390px e 1440px.
27. IF falta algum texto de `ui.entrega` THEN a validação do `content.json` SHALL falhar citando o caminho.
28. The cabeçalho da empresa SHALL ter 8px entre `h3`, cargo, período e contexto, em 390px e 1440px.
29. The `section` SHALL não ter borda superior (`border-top-width` 0px) em 390px e 1440px; a borda é a de cada `article`.

## Requirement Traceability
| Requirement ID | Story | Task | Status |
|---|---|---|---|
| EXP-01 | AC 1 | T5 | Implementing |
| EXP-02 | AC 2 | T5 | Implementing |
| EXP-03 | AC 3 | T4 | Implementing |
| EXP-04 | AC 4 | T4 | Implementing |
| EXP-05 | AC 5 | T4 | Implementing |
| EXP-06 | AC 6 | T2 | Implementing |
| EXP-07 | AC 7 | T2 | Implementing |
| EXP-08 | AC 8 | T4 | Implementing |
| EXP-09 | AC 9 | T4 | Implementing |
| EXP-10 | AC 10 | T4 | Implementing |
| EXP-11 | AC 11 | T4 | Implementing |
| EXP-12 | AC 12 | T2 | Implementing |
| EXP-13 | AC 13 | T3 | Implementing |
| EXP-14 | AC 14 | T2 | Implementing |
| EXP-15 | AC 15 | T3 | Implementing |
| EXP-16 | AC 16 | T3 | Implementing |
| EXP-17 | AC 17 | T3 | Implementing |
| EXP-18 | AC 18 | T6 | Implementing |
| EXP-19 | AC 19 | T6 | Implementing |
| EXP-20 | AC 20 | T6 | Implementing |
| EXP-21 | AC 21 | T6 | Implementing |
| EXP-22 | AC 22 | T6 | Implementing |
| EXP-23 | AC 23 | T6 | Implementing |
| EXP-24 | AC 24 | T6 | Implementing |
| EXP-25 | AC 25 | T5 | Implementing |
| EXP-26 | AC 26 | T5 | Implementing |
| EXP-27 | AC 27 | T1 | Implementing |
| EXP-28 | AC 28 | T7 | Implementing |
| EXP-29 | AC 29 | T7 | Implementing |

**Coverage:** 29 total, 29 mapped to tasks, 0 unmapped.
