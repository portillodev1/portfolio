# HARNESS.md — Manifesto de Harness

> Manifesto vivo do harness deste repo. Atualize ao criar ou mudar um controle ou ao
> aplicar uma decisão de steering.

## 1. Harnessability
- **Tipagem:** TypeScript estrito em `.ts` e `.astro`; `astro check` é o primeiro sensor.
- **Fronteiras:** conteúdo (`content.json` + schema), tokens (gerados) e apresentação
  (`src/components`, `src/layouts`, `src/pages`) ficam separados; a API vive em `src/pages/api`.
- **Frameworks fortes:** Astro, Zod, Vitest, Playwright, axe-core.
- **Situação:** greenfield; o harness entra na F0, antes de qualquer seção.

## 2. Controles por categoria

### Manutenibilidade
| Controle | Direção | Execução | Onde roda | Sinal p/ LLM? |
|---|---|---|---|---|
| `AGENTS.md` (índice) + `rules/*.md` + `docs/design/*` sob demanda | guia | inferencial | antes da geração | — |
| `astro check` (tipos em `.ts` e `.astro`) | sensor | computacional | `verify.sh quick` | sim (arquivo:linha) |
| ESLint (`typescript-eslint`, `eslint-plugin-astro`, `jsx-a11y`) | sensor | computacional | `verify.sh quick` | sim (regra + arquivo:linha) |
| Prettier `--check` | sensor | computacional | `verify.sh quick` | sim (arquivos + `scripts/lint.sh --fix`) |
| Hook `commit-msg` (Conventional Commits, sem atribuição a IA) | sensor | computacional | commit | sim |

### Fitness de design e conteúdo
| Controle | Direção | Execução | Onde roda | Sinal p/ LLM? |
|---|---|---|---|---|
| Schema Zod estrito do `content.json` | sensor | computacional | build e `verify.sh quick` | sim (caminho do campo) |
| Drift de tokens (`scripts/tokens.sh --check`) | sensor | computacional | `verify.sh quick` | sim (`FAIL [tokens]` + comando) |
| Sensor de design: cor ou `cubic-bezier` literal em `<style>` (`scripts/design/check-design.mjs`) | sensor | computacional | `verify.sh quick` | sim (`arquivo:linha` + `FAIL [design]`) |
| Regras de token/conteúdo em `rules/implementation.md` | guia | inferencial | antes da geração | — |

### Comportamento
| Controle | Direção | Execução | Onde roda | Sinal p/ LLM? |
|---|---|---|---|---|
| Spec da feature (`.specs/features/*/spec.md`, EARS) | guia | inferencial | antes da geração | — |
| Vitest (`tests/unit`) | sensor | computacional | `verify.sh quick` | sim |
| Playwright contra o servidor buildado (`tests/e2e`) | sensor | computacional | `verify.sh full` | sim (trace em `test-results/`) |
| Build da Vercel: Home na raiz e API numa função (`scripts/deploy/check-vercel-output.mjs`) | sensor | computacional | `verify.sh full` | sim (rota + `FAIL [vercel]`) |
| axe WCAG A/AA nos temas claro e escuro | sensor | computacional | `verify.sh full` | sim (regra + seletor) |
| Verifier independente + mutantes | sensor | inferencial + computacional | fim da feature | sim (`validation.md`) |

## 3. Posicionamento no ciclo ("keep quality left")
- **Durante a tarefa:** `scripts/verify.sh quick` (segundos).
- **Tarefa com e2e / fim de feature:** `scripts/verify.sh full`.
- **Commit:** hook `commit-msg` (`scripts/install-hooks.sh`).
- **Push e PR para `main`:** GitHub Actions roda `scripts/verify.sh full` (também dá para rodar à mão: aba Actions → verify → Run workflow, ou `gh workflow run verify.yml`).

## 4. Loop de autocorreção
- Todo sensor sai ≠ 0 com uma linha `FAIL [sensor] o que fazer`.
- **Eval gates:**
  | Gate | Comando | Pré-requisito |
  |---|---|---|
  | `quick` | `scripts/verify.sh quick` | Node 24 + `npm ci` |
  | `full` | `scripts/verify.sh full` | + Chromium do Playwright (`npx playwright install chromium`) |
- **Memória:** `.specs/STATE.md` (decisões + handoff) e o `tasks.md` da feature.
- **Bootstrap:** `scripts/bootstrap.sh`.
- **Separação de papéis:** quem implementa não valida; um Verifier novo fecha cada feature.

## 5. Steering log
| Data | Problema recorrente | Controle criado/ajustado |
|---|---|---|
| 2026-12-02 | Preferência do dono (herdada do `payments`): commits nunca atribuídos a IA | Hook `commit-msg` + BOUNDARIES do `AGENTS.md` |
| 2026-12-02 | Regra "só tokens em componente" era só guia | Sensor `design` no gate quick (F1/T2) |
| 2026-12-28 | Deploy "Ready" na Vercel com `/` e `/api/health` em 404 | Passos `vercel-build` e `vercel` no gate full (ADR-0005) |
