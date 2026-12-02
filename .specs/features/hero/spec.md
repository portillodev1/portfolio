# Hero Specification

## Problem Statement
O recrutador decide em cerca de 30 segundos. A primeira tela precisa dizer quem é o Gabriel,
o que ele faz e 3 resultados com número, com as ações de ver a experiência e baixar o CV.
Hoje a Home só mostra o h1 solto, com ".NET" sozinho na segunda linha em 1440px.

## Out of Scope
| Feature | Reason |
|---|---|
| Foto real | Pendência do dono (F8); aqui só o espaço reservado com a proporção final |
| Campo `foto` no `content.json` | Entra com a foto real (F8); o componente já aceita `src` |
| Animação de contagem nas métricas | Handoff: "sem contagem animada" |

## Assumptions & Open Questions
| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Quebra do h1 | Quebra de linha logo depois da primeira vírgula de `hero.h1`; sem vírgula, texto corrido | Decisão do Figma ("Gabriel Portillo,↵desenvolvedor back-end .NET") sem mudar o conteúdo | y |
| Breakpoint do layout do hero | Desktop a partir de 1024px, igual à NavBar | Tablet usa o layout mobile (handoff) | y |
| Semântica das métricas | Lista (`ul`/`li`) com valor, descrição e fonte | 3 itens paralelos; leitor de tela anuncia "lista, 3 itens" | y |
| Entrada animada | Só com `html.js`; sem JS tudo aparece direto | Handoff: "Nada pode ficar invisível esperando animação" | y |

**Open questions:** none - all resolved or logged above.

## User Stories

### P1: Primeira tela completa ⭐ MVP
**User Story**: Como recrutador, quero ver quem é, o que faz e o que entregou sem rolar a página.
1. The hero SHALL mostrar a Tag `availability` com o texto de `pessoa.disponibilidade`.
2. The hero SHALL ter um único `h1` cujo texto, sem a quebra de linha, é `hero.h1`.
3. WHILE a largura é 1440px the `h1` SHALL ocupar exatamente 2 linhas (altura 136px) e a segunda SHALL começar em "desenvolvedor".
4. IF `hero.h1` não tem vírgula THEN o título SHALL ser renderizado sem quebra (`<br>`).
5. The hero SHALL mostrar `hero.posicionamento` com largura máxima de 640px.
6. The hero SHALL renderizar um Button por item de `hero.acoes`, na ordem, com `label`, `href`, variante `estilo` e ícone `icone`; o item com `download: true` SHALL ter o atributo `download`.
7. WHILE a largura é < 1024px os botões do hero SHALL ocupar a largura total do conteúdo.
8. The hero SHALL mostrar `hero.destaques` como lista de 3 itens, cada um com `valor`, `descricao` e `fonte`, nessa ordem.
9. WHILE a largura é ≥ 1024px as 3 métricas SHALL ficar na mesma linha, com larguras iguais; WHILE < 1024px SHALL ficar empilhadas.
10. The métrica "−90%" SHALL usar o sinal de menos U+2212, não o hífen.
11. The ordem de foco depois de "Baixar CV" da nav SHALL ser "Ver experiência" e depois "Baixar CV (PDF)" do hero.

### P1: Foto
**User Story**: Como dono, quero o espaço da foto reservado para a página não pular quando ela chegar.
12. WHERE `src` não é passado the Photo SHALL renderizar um bloco decorativo (`aria-hidden="true"`) sem `<img>`, na proporção 4:5.
13. WHERE `src` é passado the Photo SHALL renderizar `<img>` com `alt` igual ao recebido, `loading="eager"`, `width` e `height`.
14. WHILE a largura é ≥ 1024px the foto SHALL medir 320×400px, à direita do texto, com as bases alinhadas; WHILE < 1024px SHALL medir 96×120px, acima da Tag.

### P1: Entrada
**User Story**: Como visitante, quero uma entrada suave que nunca esconda o conteúdo.
15. WHEN a página carrega com JS THEN Tag, h1, posicionamento, botões e métricas SHALL animar `opacity` 0→1 e `translateY(8px)`→0 em 400ms, com atrasos 0, 40, 90, 130 e 180ms.
16. WHILE `prefers-reduced-motion: reduce` está ativo, a entrada SHALL animar só `opacity`, sem `transform`.
17. WHILE o JavaScript está desligado, os elementos do hero SHALL ter `opacity` 1 e nenhuma animação.
18. WHEN a entrada termina THEN todos os elementos do hero SHALL estar com `opacity` 1.

### P1: Qualidade
**User Story**: Como dono, quero o hero coberto pelos sensores de acessibilidade.
19. The área clicável de todo link e botão do hero SHALL ter no mínimo 44×44px em 390px e 1440px.

## Requirement Traceability
| Requirement ID | Story | Task | Status |
|---|---|---|---|
| HERO-01 | AC 1 | T3 | Verified |
| HERO-02 | AC 2 | T3 | Verified |
| HERO-03 | AC 3 | T3 | Verified |
| HERO-04 | AC 4 | T3 | Verified |
| HERO-05 | AC 5 | T3 | Verified |
| HERO-06 | AC 6 | T3 | Verified |
| HERO-07 | AC 7 | T3 | Verified |
| HERO-08 | AC 8 | T2 | Verified |
| HERO-09 | AC 9 | T3 | Verified |
| HERO-10 | AC 10 | T2 | Verified |
| HERO-11 | AC 11 | T5 | Verified |
| HERO-12 | AC 12 | T1 | Verified |
| HERO-13 | AC 13 | T1 | Verified |
| HERO-14 | AC 14 | T3 | Verified |
| HERO-15 | AC 15 | T4 | Verified |
| HERO-16 | AC 16 | T4 | Verified |
| HERO-17 | AC 17 | T4 | Verified |
| HERO-18 | AC 18 | T4 | Verified |
| HERO-19 | AC 19 | T5 | Verified |

**Coverage:** 19 total, 19 mapped to tasks, 0 unmapped.

## Success Criteria
- [ ] Em 1440×900, nome, cargo, CTAs e as 3 métricas aparecem sem rolar; em 390×844, nome, cargo e CTAs. `verify.sh full` sai 0.
