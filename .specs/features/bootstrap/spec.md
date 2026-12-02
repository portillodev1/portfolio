# Bootstrap Specification

## Problem Statement

O design da Home está aprovado, mas não existe projeto. Antes de construir as seções, o repo
precisa de um esqueleto que rode ponta a ponta (página + API no mesmo processo Node) e de
sensores que impeçam um agente de inventar conteúdo, divergir dos tokens do Figma ou quebrar
acessibilidade sem perceber.

## Out of Scope

| Feature | Reason |
|---|---|
| Seções Hero, Sobre, Experiência, Projetos, Contato e Footer completas | Features F1–F6 do ROADMAP |
| Componentes visuais (Button, Tag, NavBar…) | F1 |
| Deploy, domínio, foto, PDF do CV | Pendências do dono (F8) |

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Stack | Astro 7 + `@astrojs/node` standalone, TS 6.0.x | ADR-0001 | y |
| Fontes | `@fontsource`, auto-hospedadas | ADR-0002 | n |
| Home no bootstrap | Só o h1 do hero (de `content.json`) e o link de pular | Prova o caminho conteúdo → página sem antecipar F2 | y |
| Valor inválido de tema no `localStorage` | Ignorar e seguir o sistema | Não quebrar a página por dado corrompido | y |
| Porta do servidor | `PORT` do ambiente; 4321 por padrão | Padrão do Astro | y |

**Open questions:** none - all resolved or logged above.

## User Stories

### P1: Esqueleto rodando ⭐ MVP
**User Story**: Como dono do site, quero página e API servidas pelo mesmo processo Node para ter um único deploy.
1. WHEN o cliente faz `GET /` THEN o servidor SHALL responder 200 com `<html lang="pt-BR">` e exatamente um `h1` cujo texto é `hero.h1` do `content.json`.
2. WHEN o cliente faz `GET /api/health` THEN o servidor SHALL responder 200, `content-type` `application/json` e corpo `{"status":"ok"}`.
3. IF o cliente pede uma rota inexistente THEN o servidor SHALL responder 404.
4. The página SHALL aplicar `tokens.css`: no tema claro, o fundo do `body` é `rgb(247, 249, 248)`.

### P1: Conteúdo validado
**User Story**: Como dono, quero que o build recuse conteúdo fora do formato para nenhum agente quebrar ou inventar campos.
5. WHEN `content.json` respeita o schema THEN `parseContent` SHALL devolver o objeto com os mesmos valores do arquivo.
6. IF um campo obrigatório falta ou tem tipo errado THEN `parseContent` SHALL lançar erro cuja mensagem contém o caminho do campo (ex.: `hero.destaques.0.valor`).
7. IF o objeto tem um campo desconhecido THEN `parseContent` SHALL lançar erro (schema estrito).

### P1: Tokens sincronizados com o Figma
**User Story**: Como dono, quero que `tokens.css` nunca divirja do export do Figma.
8. WHEN `src/styles/tokens.css` é igual à saída do gerador THEN `scripts/tokens.sh --check` SHALL sair 0.
9. IF `src/styles/tokens.css` difere da saída do gerador THEN `scripts/tokens.sh --check` SHALL sair 1 e imprimir `FAIL [tokens]`.

### P1: Tema sem flash e base acessível
**User Story**: Como visitante, quero o tema certo desde a primeira pintura e uma página navegável por teclado.
10. WHEN `localStorage.theme` é `"dark"` no carregamento THEN a página SHALL ter `data-theme="dark"` no `<html>` antes do `DOMContentLoaded` e fundo `rgb(13, 23, 22)`.
11. WHILE não há tema salvo e o sistema prefere escuro, a página SHALL ter fundo `rgb(13, 23, 22)`.
12. IF `localStorage.theme` tem valor diferente de `"dark"` e `"light"` THEN a página SHALL não definir `data-theme`.
13. The primeiro elemento focável SHALL ser o link "Pular para o conteúdo", com `href="#conteudo"` apontando para o `main`.
14. The página SHALL ter zero violações axe (`wcag2a`, `wcag2aa`) nos temas claro e escuro.

### P1: Harness
**User Story**: Como dono, quero gates 0/1 e um hook de commit para o agente não se autoavaliar.
15. WHEN todos os sensores passam THEN `scripts/verify.sh quick` SHALL sair 0 e imprimir `PASS verify quick`.
16. IF um sensor falha THEN `scripts/verify.sh` SHALL sair 1 e imprimir `FAIL [<sensor>]`.
17. IF a mensagem de commit não segue Conventional Commits THEN o hook `commit-msg` SHALL sair 1.
18. IF a mensagem de commit tem `Co-Authored-By` de IA ou "Generated with Claude" THEN o hook `commit-msg` SHALL sair 1.
19. WHEN há push ou PR para `main` THEN o GitHub Actions SHALL rodar `scripts/verify.sh full`.

## Requirement Traceability

| Requirement ID | Story | Task | Status |
|---|---|---|---|
| BOOT-01 | P1: Esqueleto (AC 1) | T5 | Verified |
| BOOT-02 | P1: Esqueleto (AC 2) | T6 | Verified |
| BOOT-03 | P1: Esqueleto (AC 3) | T6 | Verified |
| BOOT-04 | P1: Esqueleto (AC 4) | T5 | Verified |
| BOOT-05 | P1: Conteúdo (AC 5) | T4 | Verified |
| BOOT-06 | P1: Conteúdo (AC 6) | T4 | Verified |
| BOOT-07 | P1: Conteúdo (AC 7) | T4 | Verified |
| BOOT-08 | P1: Tokens (AC 8) | T3 | Verified |
| BOOT-09 | P1: Tokens (AC 9) | T3 | Verified |
| BOOT-10 | P1: Tema e a11y (AC 10) | T5 | Verified |
| BOOT-11 | P1: Tema e a11y (AC 11) | T5 | Verified |
| BOOT-12 | P1: Tema e a11y (AC 12) | T5 | Verified |
| BOOT-13 | P1: Tema e a11y (AC 13) | T5 | Verified |
| BOOT-14 | P1: Tema e a11y (AC 14) | T7 | Verified |
| BOOT-15 | P1: Harness (AC 15) | T2 | Verified |
| BOOT-16 | P1: Harness (AC 16) | T2 | Verified |
| BOOT-17 | P1: Harness (AC 17) | T2 | Verified |
| BOOT-18 | P1: Harness (AC 18) | T2 | Verified |
| BOOT-19 | P1: Harness (AC 19) | T8 | Verified |

**Coverage:** 19 total, 19 mapped to tasks, 0 unmapped.

## Success Criteria

- [ ] `scripts/verify.sh full` sai 0 num clone limpo (depois de `npm ci`) e no CI.
- [ ] Cada sensor falha com `FAIL [sensor] o que fazer` quando a regra dele é violada.
