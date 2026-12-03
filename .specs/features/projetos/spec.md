# Projetos Specification

## Problem Statement
O recrutador quer ver o que o Gabriel constrói fora do trabalho e abrir o código. Hoje o link "Projetos"
da nav aponta para `#projetos`, que não existe, e o projeto `payments` não aparece na página.

## Out of Scope
| Feature | Reason |
|---|---|
| Entrada do SectionHeader e dos cards, NavLink ativo no scroll; imagem ou filtro de projetos | F7 (`polimento`); fora do design aprovado |

## Assumptions & Open Questions
| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Textos dos links | Novo bloco `ui.projeto`: `github` "Ver código no GitHub", `demo` "Ver demo" | Textos do handoff; microcopy fica em `ui` (AD-007) | y |
| Nav sem projetos | Com `itens` vazio, a nav omite o item `#projetos` (desktop e menu mobile) | Sem a seção, o link quebraria | y |
| Grade fora de 1440px | < 1024px: 1 coluna, largura total; ≥ 1024px: 3 colunas iguais (384px em 1440px) | 3×384px só cabe a partir de 1440px; decisões do dono | y |
| Hover e press | Entram na F5, com `prefers-reduced-motion` | Escolha do dono | y |
| Ícone dos links | `arrow-up-right` nos dois | Tabela de movimento cita a seta do card; links externos | y |
| Links no card | Em linha com 24px de gap e quebra; no fim do card (`margin-top: auto`) | Alinha os links numa linha da grade; o handoff não fixa o gap | y |
| Gap entre cards < 1024px | 24px | Mesmo gap da grade desktop | y |
| Stack | `ul` com um `li` por tag; sem `ul` quando `stack` é vazio | Lista lida como lista pelo leitor de tela | y |
| Nome dos links | `aria-describedby` aponta para o `h3` do card; ids por posição (`projeto-1`) | Com N cards, N links "Ver código no GitHub" iguais | y |
| Grade com N cards | Testada com conteúdo de teste de 4 projetos | O `content.json` tem 1 projeto | y |
| Seção | Sem borda; padding `--layout-section-padding`; cabeçalho→grade `--layout-section-gap` | Padrão da F3 e F4 | y |
**Open questions:** none - all resolved or logged above.

## User Stories
### P1: Seção e card ⭐ MVP
**User Story**: Como recrutador, quero ver cada projeto com status, descrição, stack e links.
1. The página SHALL renderizar, logo depois de `#experiencia` no `main`, uma `section` com `id="projetos"` e `aria-labelledby` igual ao `id` do seu `h2`.
2. The seção SHALL renderizar o SectionHeader com `rotulo`, `h2` com `titulo` e a descrição `descricao`.
3. The seção SHALL renderizar um `article` por item de `itens`, na ordem do JSON, cada um com um `h3` `.t-display-m` com `nome`.
4. WHERE `status` não é `null` the card SHALL mostrar a Tag `status` com `status` como primeiro elemento, antes do `h3`.
5. IF `status` é `null` THEN o card SHALL não ter Tag `status`.
6. The card SHALL mostrar `descricao` em `.t-body-m` na cor `--color-text-secondary`, depois do `h3`.
7. The card SHALL listar `stack` num `ul`, um `li` com Tag `stack` por item, na ordem do JSON, com 8px de gap e quebra de linha.
8. IF `stack` é vazio THEN o card SHALL não ter o `ul` de stack.
9. The card SHALL ter um link Ghost com `ui.projeto.github`, `href` = `github`, ícone `arrow-up-right`, `target="_blank"`, `rel="noopener"` e `ui.nova_aba` visualmente oculto.
10. WHERE `demo` não é `null` the card SHALL ter, depois do link do GitHub, um link Ghost com `ui.projeto.demo`, `href` = `demo` e os mesmos atributos do AC 9.
11. IF `demo` é `null` THEN o card SHALL não ter o link de demo.
12. The links do card SHALL ter `aria-describedby` igual ao `id` do `h3` do card.
13. IF `itens` é vazio THEN a página SHALL não ter `section#projetos`.
14. IF `itens` é vazio THEN a nav (desktop e menu mobile) SHALL não ter link com `href="#projetos"`.
15. IF falta algum texto de `ui.projeto` THEN a validação do `content.json` SHALL falhar citando o caminho.
### P1: Clique, layout e qualidade
**User Story**: Como recrutador, quero abrir o código clicando no card, no desktop e no celular.
16. WHEN o ponto clicado é o centro da descrição THEN o elemento sob o ponteiro SHALL ser o link do GitHub (área estendida com `::after`).
17. WHEN o ponto clicado é o centro do link de demo THEN o elemento sob o ponteiro SHALL ser o link de demo.
18. WHILE a largura é ≥ 1024px os cards SHALL ficar em 3 colunas iguais com 24px de gap entre colunas e entre linhas, medindo 384px em 1440px; o 1º card SHALL começar na borda esquerda do conteúdo.
19. WHEN há 4 projetos e a largura é 1440px THEN o 4º card SHALL começar a 2ª linha, na 1ª coluna.
20. WHILE a largura é < 1024px cada card SHALL ter a largura do conteúdo, empilhado a 24px do próximo.
21. The card SHALL ter padding de 32px, 20px entre os filhos, borda 1px `--color-border-default`, raio `--radius-md` e fundo `--color-bg-page`, em 390px e 1440px.
22. The links do card SHALL ficar em linha com 24px de gap, com quebra, depois da stack e encostados no padding de baixo do card, mesmo quando outro card da linha é mais alto.
23. The seção SHALL ter padding vertical de 128px (1440px) ou 80px (390px), cabeçalho a 64px (1440px) ou 40px (390px) do 1º card e `border-top-width` 0px.
24. WHILE a largura é 390px a página SHALL não ter rolagem horizontal.
25. The seção SHALL ter 1 `h2` e um `h3` por projeto, cada `h3` dentro do `article` do seu projeto.
26. The página SHALL ter zero violações do axe na seção, nos temas claro e escuro, em 390px e 1440px.
### P2: Hover e press
**User Story**: Como recrutador com mouse, quero ver que o card inteiro é clicável.
27. WHILE o ponteiro está sobre o card e a mídia é `(hover: hover) and (pointer: fine)` the card SHALL ter borda `--color-border-accent`, `h3` em `--color-text-accent` e `translateY(-2px)`, em 200ms `--ease-out`.
28. WHILE o card está em hover the ícone dos links SHALL ter `translate(2px, -2px)`.
29. WHILE `prefers-reduced-motion: reduce` the hover SHALL mudar só as cores, sem `transform`.
30. WHEN o card é pressionado (`:active`) THEN ele SHALL ter `translateY(0) scale(0.99)` em 120ms `--ease-out`.

## Requirement Traceability
| Requirement ID | Story | Task | Status |
|---|---|---|---|
| PROJ-01 | AC 1 | T5 | Implementing |
| PROJ-02 | AC 2 | T5 | Implementing |
| PROJ-03 | AC 3 | T3 | Implementing |
| PROJ-04 | AC 4 | T3 | Implementing |
| PROJ-05 | AC 5 | T3 | Implementing |
| PROJ-06 | AC 6 | T3 | Implementing |
| PROJ-07 | AC 7 | T3 | Implementing |
| PROJ-08 | AC 8 | T3 | Implementing |
| PROJ-09 | AC 9 | T3 | Implementing |
| PROJ-10 | AC 10 | T3 | Implementing |
| PROJ-11 | AC 11 | T3 | Implementing |
| PROJ-12 | AC 12 | T3 | Implementing |
| PROJ-13 | AC 13 | T5 | Implementing |
| PROJ-14 | AC 14 | T4 | Implementing |
| PROJ-15 | AC 15 | T1 | Implementing |
| PROJ-16 | AC 16 | T7 | Implementing |
| PROJ-17 | AC 17 | T7 | Implementing |
| PROJ-18 | AC 18 | T6 | Implementing |
| PROJ-19 | AC 19 | T6 | Implementing |
| PROJ-20 | AC 20 | T6 | Implementing |
| PROJ-21 | AC 21 | T6 | Implementing |
| PROJ-22 | AC 22 | T6 | Implementing |
| PROJ-23 | AC 23 | T6 | Implementing |
| PROJ-24 | AC 24 | T6 | Implementing |
| PROJ-25 | AC 25 | T5 | Implementing |
| PROJ-26 | AC 26 | T5 | Implementing |
| PROJ-27 | AC 27 | T8 | Implementing |
| PROJ-28 | AC 28 | T8 | Implementing |
| PROJ-29 | AC 29 | T8 | Implementing |
| PROJ-30 | AC 30 | T8 | Implementing |

**Coverage:** 30 total, 30 mapped to tasks, 0 unmapped.
