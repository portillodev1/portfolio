# Sobre Specification

## Problem Statement
Depois do hero, o recrutador quer confirmar em poucos segundos a stack e a formação do Gabriel.
Hoje a Home termina no hero: o link "Sobre" da nav aponta para `#sobre`, que não existe, e
bio, formação e stack do `content.json` não aparecem na página.

## Goals
- [ ] A seção `#sobre` mostra bio, formação e a stack em 2 grupos, tudo vindo de `sobre` no `content.json`.
- [ ] O link "Sobre" da nav leva à seção; `scripts/verify.sh full` sai 0 com axe limpo nos dois temas.

## Out of Scope
| Feature | Reason |
|---|---|
| Entrada do SectionHeader ao rolar | Reveal das seções é da F7 (`polimento`) |
| NavLink ativo no scroll | F7 |
| Texto novo (ex.: rótulo "Formação") | Texto vem só do `content.json`; mudar exige o dono |
| Tags clicáveis ou com link | Handoff: a Tag `stack` não é clicável |

## Assumptions & Open Questions
| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Breakpoint | Duas colunas a partir de 1024px; abaixo, uma coluna | Igual a NavBar e hero (F2) | y |
| Tipografia da formação | `curso` em `.t-body-m` `text-primary`; `quando` em `.t-caption` `text-secondary`, abaixo do curso | O handoff não define; segue o par título/período da experiência | y |
| Rótulo acima da formação | Nenhum; a formação vem logo abaixo da bio, sem título | O handoff descreve só "a formação 32px abaixo" e não há texto para rótulo no `content.json` | y |
| Padding vertical da seção | `--layout-section-padding` em cima e embaixo: 128px no desktop, 80px no mobile | O token vem do Figma (`figma-export.json`); substitui o chute de 96/64px aprovado antes | y |
| Largura das colunas | Coluna esquerda com 560px; a stack ocupa o resto | "bio de 560px" no handoff | y |
| Quantidade de grupos da stack | Um grupo por chave de `sobre.stack`, na ordem do JSON (hoje 2) | O schema aceita N; o layout em coluna não depende de 2 | y |
| Stack vazia | O schema passa a exigir ao menos 1 grupo; build falha sem grupo | Mesmo padrão de `formacao` (`min(1)`); evita coluna vazia | y |
| Semântica dos grupos | Rótulo em `<p class="t-label">` e tags em `<ul aria-labelledby>`; sem h3 | Títulos: h3 só para empresa e projeto (handoff, seção 9) | y |

**Open questions:** none - all resolved or logged above.

## User Stories

### P1: Conteúdo da seção ⭐ MVP
**User Story**: Como recrutador, quero ver bio, formação e stack logo depois do hero.
1. The página SHALL renderizar, logo depois do hero dentro do `main`, uma `section` com `id="sobre"` e `aria-labelledby` igual ao `id` do seu `h2`.
2. The seção SHALL renderizar o SectionHeader com rótulo `sobre.rotulo` e `h2` com `sobre.titulo`, sem descrição.
3. The seção SHALL mostrar `sobre.bio` em `.t-body-l` com largura máxima de 560px.
4. The seção SHALL mostrar `sobre.formacao` como lista com um item por entrada, na ordem do JSON, cada um com `curso` e `quando` nessa ordem.
5. The seção SHALL renderizar um grupo por chave de `sobre.stack`, na ordem do JSON, com a chave como rótulo em `.t-label`.
6. The grupo SHALL renderizar uma Tag `stack` por item, na ordem do JSON, dentro de uma lista com `aria-labelledby` igual ao `id` do rótulo do grupo.
7. IF `sobre.stack` não tem nenhum grupo THEN a validação do `content.json` SHALL falhar.
8. WHEN o visitante clica em "Sobre" na nav THEN a URL SHALL terminar em `#sobre` e o `h2` da seção SHALL ficar na viewport, abaixo da borda inferior do header.

### P1: Layout
**User Story**: Como recrutador, quero a seção legível no desktop e no celular.
9. WHILE a largura é ≥ 1024px a coluna de bio e formação e a coluna da stack SHALL ficar lado a lado, com 64px entre elas.
10. WHILE a largura é ≥ 1024px a formação SHALL começar 32px abaixo da bio, e os grupos da stack SHALL ficar a 40px um do outro.
11. WHILE a largura é < 1024px a stack SHALL ficar abaixo da formação, em uma coluna, com 40px entre os blocos.
12. The tags de um grupo SHALL ficar a 8px umas das outras e quebrar linha quando não couberem.
13. The seção SHALL ter borda superior de 1px na cor `--color-border-default`.
14. WHILE a largura é 390px a página SHALL não ter rolagem horizontal (`scrollWidth` igual a `clientWidth`).
18. WHILE a largura é ≥ 1024px a coluna de bio e formação SHALL medir exatamente 560px de largura.
19. The seção SHALL ter `padding-top` e `padding-bottom` iguais a `--layout-section-padding`: 128px em 1440px e 80px em 390px.
20. The item da formação SHALL mostrar `curso` em `.t-body-m` na cor `--color-text-primary` e `quando` em `.t-caption` na cor `--color-text-secondary`.

### P1: Qualidade
**User Story**: Como dono, quero a seção coberta pelos sensores de acessibilidade.
15. The seção SHALL ter exatamente um `h2` e nenhum `h3`.
16. The seção SHALL não ter elemento focável.
17. The página SHALL ter zero violações do axe com a seção renderizada, nos temas claro e escuro, em 390px e 1440px.

## Edge Cases
- IF `sobre.stack` não tem grupo THEN o build SHALL falhar na validação (AC 7).
- WHEN um grupo tem mais tags do que cabem na linha THEN as tags SHALL quebrar linha sem rolagem horizontal (AC 12, 14).

## Requirement Traceability
| Requirement ID | Story | Task | Status |
|---|---|---|---|
| SOBRE-01 | AC 1 | T2 | Implementing |
| SOBRE-02 | AC 2 | T2 | Implementing |
| SOBRE-03 | AC 3 | T2 | Implementing |
| SOBRE-04 | AC 4 | T2 | Implementing |
| SOBRE-05 | AC 5 | T2 | Implementing |
| SOBRE-06 | AC 6 | T2 | Implementing |
| SOBRE-07 | AC 7 | T1 | Implementing |
| SOBRE-08 | AC 8 | T2 | Implementing |
| SOBRE-09 | AC 9 | T3 | Implementing |
| SOBRE-10 | AC 10 | T3 | Implementing |
| SOBRE-11 | AC 11 | T3 | Implementing |
| SOBRE-12 | AC 12 | T3 | Implementing |
| SOBRE-13 | AC 13 | T3 | Implementing |
| SOBRE-14 | AC 14 | T3 | Implementing |
| SOBRE-15 | AC 15 | T2 | Implementing |
| SOBRE-16 | AC 16 | T2 | Implementing |
| SOBRE-17 | AC 17 | T2 | Implementing |
| SOBRE-18 | AC 18 | T4 | Implementing |
| SOBRE-19 | AC 19 | T4 | Implementing |
| SOBRE-20 | AC 20 | T4 | Implementing |

**Coverage:** 20 total, 20 mapped to tasks, 0 unmapped.

## Success Criteria
- [ ] Em 1440px, bio, formação e os 2 grupos da stack aparecem em duas colunas; em 390px, em uma coluna sem rolagem horizontal.
- [ ] `scripts/verify.sh full` sai 0.
