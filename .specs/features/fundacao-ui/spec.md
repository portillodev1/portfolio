# Fundação de UI Specification

## Problem Statement
A Home só tem o h1. As seções F2–F6 dependem dos mesmos blocos (ícones, botões, tags, cabeçalho
de seção, NavBar com tema e menu, rodapé); sem eles, cada seção reinventaria estilos e estados.

## Out of Scope
| Feature | Reason |
|---|---|
| Hero, Sobre, Experiência, Projetos, Contato | F2–F6 |
| NavLink ativo conforme o scroll (IntersectionObserver) | F7; aqui só o estado visual via `current` |
| Metric, ExperienceEntry, DeliveryItem, ProjectCard, Photo | Usados só pela seção dona (F2, F4, F5) |

## Assumptions & Open Questions
| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Microcopy da interface | Bloco `ui` no `content.json`: links "Sobre", "Experiência", "Projetos", "Contato"; "Baixar CV" e "Baixar CV (PDF)"; "Ativar modo escuro/claro"; "Abrir menu"/"Fechar menu"; "(abre em nova aba)"; "Pular para o conteúdo"; rodapé "GitHub", "LinkedIn", "E-mail" | Texto visível só vem do `content.json`; rótulos do Figma e do handoff; aprovado pelo dono em 02/12 | y |
| Breakpoint da NavBar | Desktop a partir de 1024px; abaixo disso, menu mobile | Tablet usa o layout mobile (handoff) | y |
| Ícones | SVG inline do Feather (licença MIT), sem dependência | 8 ícones; um pacote seria peso à toa | y |
| Wordmark | Link para `/` (topo) | Handoff: "Wordmark (link para o topo)" | y |
| Botão "Baixar CV" da nav | Secondary com ícone `download` | Mesmo ícone do CTA do hero; aprovado pelo dono | y |

**Open questions:** none - all resolved or logged above.

## User Stories
### P1: Blocos de ação e texto ⭐ MVP
**User Story**: Como quem constrói as seções, quero componentes com as props e estados do Figma para montar F2–F6 sem estilo novo.
1. The Icon SHALL renderizar um SVG 20×20 com `stroke-width="1.75"`, `stroke="currentColor"` e `aria-hidden="true"` para `arrow-right`, `arrow-up-right`, `download`, `mail`, `sun`, `moon`, `menu` e `x`.
2. The Button SHALL renderizar um `<a>` com o `href` e o `label` recebidos e, quando há `icon`, o ícone depois do texto.
3. WHERE `external` está ativo the Button SHALL ter `target="_blank"`, `rel="noopener"` e o texto visualmente oculto "(abre em nova aba)".
4. WHERE `download` está ativo the Button SHALL ter o atributo `download`.
5. The IconButton SHALL ter nome acessível igual ao `label` recebido.
6. The Tag SHALL renderizar as variantes `stack`, `status` e `availability`; `status` e `availability` SHALL ter um ponto decorativo com `aria-hidden="true"`.
7. The SectionHeader SHALL renderizar o rótulo como texto (não título), o título como `h2` e a descrição só quando ela é passada.
8. WHEN o NavLink recebe `current` THEN ele SHALL ter `aria-current="true"`.
9. IF a chave de um texto do bloco `ui` falta no `content.json` THEN `parseContent` SHALL lançar erro com o caminho `ui.<chave>`.

### P1: Tema claro e escuro
**User Story**: Como visitante, quero trocar o tema e que a escolha fique salva.
10. WHEN o visitante clica no botão de tema no tema claro THEN a página SHALL ter `data-theme="dark"`, `localStorage.theme` igual a `"dark"`, o botão com `aria-pressed="true"` e nome "Ativar modo claro".
11. WHEN o visitante clica no botão de tema no tema escuro THEN a página SHALL ter `data-theme="light"`, `localStorage.theme` igual a `"light"`, `aria-pressed="false"` e nome "Ativar modo escuro".
12. WHEN o visitante recarrega a página depois de escolher THEN a página SHALL manter o tema escolhido.
13. WHILE o JavaScript está desligado the botão de tema SHALL não ficar visível.

### P1: NavBar e menu mobile
**User Story**: Como recrutador, quero chegar a qualquer seção e ao CV de qualquer ponto da página.
14. WHILE a largura é ≥ 1024px the NavBar SHALL mostrar o wordmark, os 4 links em `nav` "Principal", o botão de tema e "Baixar CV" (href `pessoa.cv_pdf`, com `download`), sem o botão de menu.
15. WHILE a largura é < 1024px the NavBar SHALL mostrar o wordmark, o botão de tema e o botão de menu (`aria-expanded="false"`, `aria-controls="menu-mobile"`), sem os 4 links.
16. WHEN o visitante abre o menu THEN o painel `#menu-mobile` SHALL mostrar os 4 links e "Baixar CV (PDF)", com o botão em `aria-expanded="true"` e nome "Fechar menu".
17. WHEN o visitante aperta Esc com o menu aberto THEN o menu SHALL fechar e o foco SHALL voltar ao botão de menu.
18. WHEN o visitante ativa um link do painel THEN o menu SHALL fechar.
19. WHILE o JavaScript está desligado e a largura é < 1024px the página SHALL mostrar os 4 links.
20. WHEN a página rola 800px THEN a NavBar SHALL continuar com o topo em 0.

### P1: Rodapé
**User Story**: Como recrutador, quero os contatos também no fim da página.
21. The Footer SHALL mostrar `rodape.assinatura` e os links GitHub (`pessoa.github`) e LinkedIn (`pessoa.linkedin`) em nova aba e E-mail (`mailto:` + `pessoa.email`).

### P1: Qualidade da Home
**User Story**: Como dono, quero acessibilidade e tokens garantidos por sensores.
22. The ordem de foco no desktop SHALL ser: link de pular, wordmark, Sobre, Experiência, Projetos, Contato, botão de tema, "Baixar CV".
23. The área clicável de todo link e botão do header e do footer SHALL ter no mínimo 44×44px em 390px e em 1440px.
24. The Home SHALL ter zero violações axe (`wcag2a`, `wcag2aa`) em 1440px e 390px, nos dois temas e com o menu aberto.
25. IF um estilo em `src/components` ou `src/layouts` usa cor literal (hex, `rgb(`, `hsl(`) ou `cubic-bezier(` THEN `scripts/verify.sh quick` SHALL sair 1 com `FAIL [design]`.
26. WHILE `prefers-reduced-motion: reduce` está ativo, o painel aberto do menu SHALL ter `transform` igual a `none`.

## Requirement Traceability
| Requirement ID | Story | Task | Status |
|---|---|---|---|
| UI-01 | AC 1 | T3 | Verified |
| UI-02 | AC 2 | T4 | Verified |
| UI-03 | AC 3 | T4 | Verified |
| UI-04 | AC 4 | T4 | Verified |
| UI-05 | AC 5 | T5 | Verified |
| UI-06 | AC 6 | T7 | Verified |
| UI-07 | AC 7 | T8 | Verified |
| UI-08 | AC 8 | T6 | Verified |
| UI-09 | AC 9 | T1 | Verified |
| UI-10 | AC 10 | T9 | Verified |
| UI-11 | AC 11 | T9 | Verified |
| UI-12 | AC 12 | T9 | Verified |
| UI-13 | AC 13 | T9 | Verified |
| UI-14 | AC 14 | T10 | Verified |
| UI-15 | AC 15 | T10 | Verified |
| UI-16 | AC 16 | T10 | Verified |
| UI-17 | AC 17 | T10 | Verified |
| UI-18 | AC 18 | T10 | Verified |
| UI-19 | AC 19 | T10 | Verified |
| UI-20 | AC 20 | T10 | Verified |
| UI-21 | AC 21 | T11 | Verified |
| UI-22 | AC 22 | T12 | Verified |
| UI-23 | AC 23 | T12 | Verified |
| UI-24 | AC 24 | T12 | Verified |
| UI-25 | AC 25 | T2 | Verified |
| UI-26 | AC 26 | T10 | Verified |

**Coverage:** 26 total, 26 mapped to tasks, 0 unmapped.

## Success Criteria
- [ ] `verify.sh full` sai 0 com NavBar e Footer na Home; F2–F6 montam seções só com estes componentes e tokens.
