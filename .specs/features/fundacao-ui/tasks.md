# Fundação de UI Tasks

Execute com a skill `tlc-spec-driven` (ative pelo nome; se não ativar, PARE).
**Design**: `.specs/features/fundacao-ui/design.md` · **Status**: Approved

## Test Coverage Matrix
> Guidelines found: `rules/tests.md`, `rules/implementation.md`, `AGENTS.md`.
| Code Layer | Required Test Type | Coverage Expectation | Location Pattern | Run Command |
|---|---|---|---|---|
| Componentes (markup/props) e scripts | unit | 1:1 com os ACs da tarefa | `tests/unit/**/*.test.ts` | `scripts/test.sh` |
| Comportamento na página (JS, viewport, a11y) | e2e | Todo AC de comportamento: sucesso + borda | `tests/e2e/*.spec.ts` | `scripts/test.sh --e2e` |
## Gate Check Commands
| Gate Level | When to Use | Command |
|---|---|---|
| Quick | Tarefas só com unit | `scripts/verify.sh quick` |
| Full | Tarefas com e2e e fim de fase | `scripts/verify.sh full` |

## Execution Plan
### Phase 1: Blocos base
```
T1 → T2 → T3 → T4 → T5 → T6 → T7 → T8
```
### Phase 2: Chrome da página
```
T9 → T10 → T11 → T12
```

## Task Breakdown
### T1: Bloco `ui` no conteúdo ✅
**What**: Bloco `ui` no `content.json` e no schema; `Base.astro` lê `ui.pular` (UI-09). Pronto: chave faltando cita `ui.<chave>`; strict cobre `ui` e `ui.rodape`.
**Where**: `src/lib/content.ts`
**Depends on**: None
**Tests**: unit
**Gate**: quick
### T2: Sensor de design ✅
**What**: `check-design.mjs` + passo `design` no `verify.sh quick` (UI-25). Pronto: hex, `rgb(`, `hsl(` e `cubic-bezier(` num `<style>` falham; repo real passa.
**Where**: `scripts/design/check-design.mjs`
**Depends on**: T1
**Tests**: unit
**Gate**: quick
### T3: Icon ✅
**What**: 8 ícones Feather (UI-01). Pronto: cada nome sai 20×20, stroke 1.75, `currentColor`, `aria-hidden`.
**Where**: `src/components/Icon.astro`
**Depends on**: T2
**Tests**: unit
**Gate**: quick
### T4: Button ✅
**What**: Primary, Secondary, Ghost com estados do handoff (UI-02, UI-03, UI-04).
**Where**: `src/components/Button.astro`
**Depends on**: T3
**Tests**: unit
**Gate**: quick
### T5: IconButton ✅
**What**: Botão 44×44 com nome acessível e ícone alternativo (UI-05).
**Where**: `src/components/IconButton.astro`
**Depends on**: T4
**Tests**: unit
**Gate**: quick
### T6: NavLink ✅
**What**: Link de nav com sublinhado e `current` (UI-08).
**Where**: `src/components/NavLink.astro`
**Depends on**: T5
**Tests**: unit
**Gate**: quick
### T7: Tag ✅
**What**: Variantes `stack`, `status`, `availability` (UI-06).
**Where**: `src/components/Tag.astro`
**Depends on**: T6
**Tests**: unit
**Gate**: quick
### T8: SectionHeader ✅
**What**: Rótulo, `h2` e descrição opcional (UI-07).
**Where**: `src/components/SectionHeader.astro`
**Depends on**: T7
**Tests**: unit
**Gate**: quick
### T9: ThemeToggle ✅
**What**: Botão de tema com persistência e classe `js` no `<html>` (UI-10..13), montado no header.
**Where**: `src/components/ThemeToggle.astro`
**Depends on**: None (fase 1 concluída)
**Tests**: e2e
**Gate**: full
### T10: NavBar e menu mobile ✅
**What**: NavBar desktop e mobile, painel, Esc, sticky, sem JS, reduced motion (UI-14..20, UI-26).
**Where**: `src/components/NavBar.astro`
**Depends on**: T9
**Tests**: e2e
**Gate**: full
### T11: Footer ✅
**What**: Assinatura e links GitHub, LinkedIn, E-mail (UI-21), montado na Home.
**Where**: `src/components/Footer.astro`
**Depends on**: T10
**Tests**: unit
**Gate**: full
### T12: Qualidade da Home montada ✅
**What**: Ordem de foco, alvos de 44px e axe em 1440/390, dois temas, menu aberto (UI-22, UI-23, UI-24).
**Where**: `tests/e2e/a11y.spec.ts`
**Depends on**: T11
**Tests**: e2e
**Gate**: full
