# AGENTS.md

Portfólio de Gabriel Portillo (dev back-end .NET): Home única para o teste dos 30 segundos
de recrutador. Astro 7 + `@astrojs/node` (página pré-renderizada + API no mesmo processo
Node), TypeScript, conteúdo em `src/content/content.json`, tokens gerados do Figma.

## BOUNDARIES

**SEMPRE**
- **PROGRESSIVE LOADING — NÃO LEIA TUDO.** Abra só o que a Quick reference manda para a tarefa.
- Rode os scripts de `scripts/`; não monte `npx`/`npm` na mão.
- Antes de dizer "pronto", rode `scripts/verify.sh` no gate da tarefa; só conclua com saída 0.
- Carregue a `rules/*.md` da tarefa ANTES de codar.
- Docs, rules e specs: 30–70 linhas (ideal), 100 no máximo. Passou → quebre e indexe.

**PERGUNTE QUANDO**
- For dar push, abrir PR ou fazer deploy.
- For mudar texto ou número do `content.json` (vêm do CV do dono).
- Precisar de dependência nova ou decisão de arquitetura → ADR em `docs/adr/`.
- For apagar ou renomear spec, design, ADR ou doc.

**NUNCA**
- Ler o repo ou `docs/` inteiros "por garantia".
- Editar `src/styles/tokens.css` ou `docs/design/tokens.json` à mão (são gerados).
- Escrever cor, espaçamento ou fonte literal em componente (use os tokens).
- Colocar o Claude como autor ou adicionar `Co-Authored-By`/atribuição a IA em commit ou PR.
- Commitar ou dar push direto na `main`: toda feature vai por branch + PR revisado pelo dono.
- Enfraquecer, pular ou apagar teste para o gate passar.

## Comece aqui
1. `scripts/bootstrap.sh` — branch, commits, handoff e tasks pendentes, sem reler o repo.
2. `.specs/STATE.md` — decisões (`AD-NNN`) e handoff.
3. Feature em andamento: `.specs/features/<slug>/` · próximas: `.specs/ROADMAP.md`.

## Comandos
| Preciso… | Rode |
|---|---|
| Instalar | `npm ci` e `scripts/install-hooks.sh` (uma vez por clone) |
| Rodar em dev | `npm run dev` |
| Gate rápido (tipos, lint, format, tokens, design, unit) | `scripts/verify.sh quick` |
| Gate completo (+ build da Vercel, build Node, e2e e axe) | `scripts/verify.sh full` |
| Testes | `scripts/test.sh [--e2e] [--filter <padrão>]` |
| Corrigir lint e formatação | `scripts/lint.sh --fix` |
| Regenerar tokens do Figma | `scripts/tokens.sh` |
| Build de produção | `scripts/build.sh` e `node dist/server/entry.mjs` |

## Quick reference — carregue só a linha da tarefa
| Tarefa | Carregue | Skill |
|---|---|---|
| Componente, seção ou página | `rules/implementation.md` + o arquivo do componente via `docs/design/README.md` | `tlc-spec-driven` |
| Endpoint de API | `rules/implementation.md` | `tlc-spec-driven` |
| Testes | `rules/tests.md` | — |
| Microinteração | `docs/design/sections-theme-motion.md` | `emil-design-eng` |
| Tokens ou tema | `docs/design/tokens.md` | — |
| Guias, sensores, gates | `HARNESS.md` | `harness-engineering` |
| Rodar várias tarefas sozinho | — | `loop-engineering` (só se precisar) |
| Rotear a demanda | — | `agentic-delivery` |
| API atual de Astro, Zod, Playwright | context7 MCP (cite a versão do `package.json`) | — |

## Git e limpeza
- Conventional Commits (`feat(hero): ...`), um commit por tarefa, autor = dono do repo.
  O hook `scripts/hooks/commit-msg` valida o formato e barra atribuição a IA.
- Uma branch por feature (`feat/<slug>`, criada da `main` atualizada); PR para a `main`.
  O dono revisa e faz o merge; o agente nunca faz merge (ADR-0004).
- Commit só com aprovação do dono; push e PR só com pedido explícito.
- Feature aprovada (PR mergeado): apague `tasks.md`; preserve `spec.md`, `design.md`, `validation.md`,
  `STATE.md`, `ROADMAP.md`, `rules/`, `docs/`, `HARNESS.md`.
- No `loop-engineering`, limpe só quando o loop inteiro terminar e for aprovado.
