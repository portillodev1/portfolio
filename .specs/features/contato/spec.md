# Contato Specification

## Problem Statement
Depois de ver os projetos, o recrutador quer falar com o Gabriel. Hoje o link "Contato" da nav aponta para
`#contato`, que não existe, e a página termina nos projetos.

## Goals
- [ ] A seção `#contato` mostra o e-mail e os links de e-mail, LinkedIn e GitHub, com textos do `content.json`.
- [ ] O link "Contato" da nav leva à seção; `scripts/verify.sh full` sai 0 com axe limpo nos dois temas.

## Out of Scope
| Feature | Reason |
|---|---|
| Formulário, serviço de envio e dependência nova | O dono escolheu só links: custo zero e nenhum dado guardado |
| Telefone | O dono não quer publicar |
| Botão "Copiar e-mail" e "Baixar CV" na seção | O dono aprovou deixar fora; o CV já está na nav e no hero |
| Entrada do SectionHeader e NavLink ativo no scroll | F7 (`polimento`) |

## Assumptions & Open Questions
| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Textos | `contato` do `content.json` sem mudança e novo `ui.contato.email` "Enviar e-mail" | Texto do Figma; microcopy fica em `ui` (AD-007); aprovado pelo dono na prévia | y |
| Rótulos LinkedIn e GitHub | Reusam `ui.rodape.linkedin` e `ui.rodape.github` | Mesmos textos do rodapé, sem duplicar | y |
| Breakpoint | Layout desktop a partir de 1024px | Igual às outras seções | y |
| Espaços | `--layout-section-gap` entre cabeçalho, e-mail e botões; sem borda superior | Script do Figma (`02-build-home.js`) e prévia aprovada | y |
| Estilo do e-mail | `--color-text-primary`, sem sublinhado, área de toque de 44px | Prévia aprovada; alvo mínimo do handoff | y |

**Open questions:** none - all resolved or logged above.

## User Stories
### P1: Falar com o Gabriel ⭐ MVP
**User Story**: Como recrutador, quero ver o e-mail e abrir os canais de contato no fim da página.
1. The página SHALL renderizar, logo depois de `#projetos` e como último elemento do `main`, uma `section` com `id="contato"` e `aria-labelledby` igual ao `id` do seu `h2`.
2. The seção SHALL renderizar o SectionHeader com `contato.rotulo`, `h2` com `contato.titulo` e a descrição `contato.descricao`.
3. The seção SHALL mostrar `pessoa.email` como texto de um link com `href` `mailto:` + `pessoa.email`, sem `target`.
4. The seção SHALL ter uma lista com 3 links, nesta ordem: Primary `ui.contato.email` "Enviar e-mail" (ícone `mail`), Ghost LinkedIn e Ghost GitHub (ícone `arrow-up-right`).
5. The link "Enviar e-mail" SHALL ter `href` `mailto:` + `pessoa.email`, sem `target`.
6. The links LinkedIn e GitHub SHALL ter `href` `pessoa.linkedin` e `pessoa.github`, `target="_blank"`, `rel="noopener"` e `ui.nova_aba` visualmente oculto.
7. WHEN o visitante clica em "Contato" na nav (desktop ou menu mobile) THEN a URL SHALL terminar em `#contato` e o `h2` da seção SHALL ficar na viewport, abaixo da borda inferior do header.
8. IF falta `ui.contato.email` THEN a validação do `content.json` SHALL falhar citando o caminho.
9. The seção SHALL não ter link `tel:`.

### P1: Layout e qualidade
**User Story**: Como recrutador, quero a seção legível e fácil de tocar no desktop e no celular.
10. WHILE a largura é ≥ 1024px o e-mail SHALL ter a fonte, o tamanho e a altura de linha de `.t-display-m`; abaixo disso, os de `.t-heading`.
11. The e-mail SHALL ter a cor `--color-text-primary`.
12. WHILE a largura é ≥ 1024px os 3 links SHALL ficar em linha, com 24px entre eles.
13. WHILE a largura é < 1024px os 3 links SHALL ficar empilhados, com 8px entre eles, e "Enviar e-mail" SHALL ter a largura do conteúdo.
14. The cabeçalho, o e-mail e a lista SHALL ficar a 64px um do outro em 1440px e a 40px em 390px.
15. The seção SHALL ter padding vertical de 128px em 1440px e de 80px em 390px, e `border-top-width` 0px.
16. The links da seção SHALL medir pelo menos 44×44px em 390px e 1440px.
17. WHILE a largura é 390px a página SHALL não ter rolagem horizontal.
18. The seção SHALL ter exatamente um `h2` e nenhum `h3`.
19. The seção SHALL ter zero violações do axe, nos temas claro e escuro, em 390px e 1440px.
20. WHILE o JavaScript está desligado a seção SHALL mostrar o e-mail e os 3 links.

## Requirement Traceability
| Requirement ID | Story | Task | Status |
|---|---|---|---|
| CONT-01 | AC 1 | T1 | Implemented |
| CONT-02 | AC 2 | T1 | Implemented |
| CONT-03 | AC 3 | T1 | Implemented |
| CONT-04 | AC 4 | T1 | Implemented |
| CONT-05 | AC 5 | T1 | Implemented |
| CONT-06 | AC 6 | T1 | Implemented |
| CONT-07 | AC 7 | T1 | Implemented |
| CONT-08 | AC 8 | T1 | Implemented |
| CONT-09 | AC 9 | T1 | Implemented |
| CONT-10 | AC 10 | T1 | Implemented |
| CONT-11 | AC 11 | T1 | Implemented |
| CONT-12 | AC 12 | T1 | Implemented |
| CONT-13 | AC 13 | T1 | Implemented |
| CONT-14 | AC 14 | T1 | Implemented |
| CONT-15 | AC 15 | T1 | Implemented |
| CONT-16 | AC 16 | T1 | Implemented |
| CONT-17 | AC 17 | T1 | Implemented |
| CONT-18 | AC 18 | T1 | Implemented |
| CONT-19 | AC 19 | T1 | Implemented |
| CONT-20 | AC 20 | T1 | Implemented |

**Coverage:** 20 total, 20 mapped to tasks, 0 unmapped.
