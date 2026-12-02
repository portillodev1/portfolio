# Fundação de UI — Design

Medidas, cores e estados de cada componente: `docs/design/components-actions.md` e
`components-blocks.md` (abra só o do componente da tarefa). Movimento:
`docs/design/sections-theme-motion.md` § Movimento.

## Componentes (`src/components/`)

| Componente | Props | Notas |
|---|---|---|
| `Icon.astro` | `name`, `size = 20` | Paths do Feather num mapa; stroke 1.75, `currentColor`, `aria-hidden` |
| `Button.astro` | `variant`, `label`, `href`, `icon?`, `external?`, `download?`, `full?` | Sempre `<a>`; `full` = largura total no mobile; texto oculto vem de `ui.nova_aba` |
| `IconButton.astro` | `label`, `icon`, `iconAlt?`, `...attrs` | `<button type="button">`; `iconAlt` = segundo ícone (lua/sol, menu/x) trocado por CSS |
| `NavLink.astro` | `label`, `href`, `current?` | Sublinhado em `::after` com `scaleX` |
| `Tag.astro` | `variant`, `label` | `stack` · `status` · `availability` |
| `SectionHeader.astro` | `label`, `title`, `description?`, `id?` | `id` vai no `h2` para `aria-labelledby` da seção |
| `ThemeToggle.astro` | — | IconButton + `<script>`; lê textos de `ui` |
| `NavBar.astro` | — | `header` sticky; desktop e painel mobile; `<script>` do menu |
| `Footer.astro` | — | `footer` com assinatura e 3 links Ghost |

Estilos com `<style>` escopado do Astro e só tokens. Hover só em
`@media (hover: hover) and (pointer: fine)`. Com `prefers-reduced-motion: reduce`, nada de
`transform`; só `opacity` e cor em `var(--dur-exit)`.

## Conteúdo (`content.json` › `ui`)

```json
"ui": { "pular": "...", "nav_rotulo": "Principal",
  "nav": [{ "label": "Sobre", "href": "#sobre" }, ...4],
  "cv_curto": "Baixar CV", "cv_longo": "Baixar CV (PDF)",
  "tema_escuro": "Ativar modo escuro", "tema_claro": "Ativar modo claro",
  "menu_abrir": "Abrir menu", "menu_fechar": "Fechar menu", "nova_aba": "(abre em nova aba)",
  "rodape": { "github": "GitHub", "linkedin": "LinkedIn", "email": "E-mail" } }
```

`Base.astro` passa a ler `ui.pular` (hoje o texto está fixo no layout).

## JavaScript progressivo

- O script inline do `<head>` (F0) também põe a classe `js` no `<html>`.
- Elementos que só funcionam com JS (`.js-only`: botão de tema, botão de menu) ficam
  `display: none` sem `html.js`. Sem JS, o painel do menu fica sempre visível (UI-19).
- **Tema:** tema efetivo = `data-theme` ou, se ausente, `matchMedia('(prefers-color-scheme: dark)')`.
  Clique inverte, grava `data-theme` e `localStorage.theme`, atualiza `aria-pressed` e
  `aria-label` (textos em `data-*` vindos do `content.json`).
- **Menu:** botão alterna `aria-expanded`, `aria-label` e o atributo `data-open` do painel.
  Esc fecha e devolve o foco; clique em link do painel fecha. Painel abaixo da barra,
  `position: absolute` dentro do `header`.

## Sensor de design (UI-25)

`scripts/design/check-design.mjs [--root <dir>]`: lê `src/components/**/*.astro`,
`src/layouts/**/*.astro` e `src/styles/global.css`; nos `.astro` só o conteúdo de
`<style>`. Proíbe `#hex`, `rgb(`/`rgba(`, `hsl(`/`hsla(` e `cubic-bezier(`. Saída por
ocorrência `arquivo:linha: <regra>`, depois `FAIL [design] use os tokens de
src/styles/tokens.css` e exit 1. Entra no `verify.sh quick` antes de `unit`.

## Testes

| O quê | Como | Onde |
|---|---|---|
| Markup e props (UI-01..09, 21) | Vitest + `experimental_AstroContainer` (`renderToString`) | `tests/unit/components/*.test.ts` |
| Sensor de design (UI-25) | Vitest com `--root` num diretório temporário | `tests/unit/check-design.test.ts` |
| Tema, NavBar, menu, sticky, sem JS, reduced motion | Playwright (viewport 1440 e 390; `javaScriptEnabled: false`) | `tests/e2e/theme.spec.ts`, `navbar.spec.ts` |
| Foco, alvos de 44px, axe | Playwright na Home montada | `tests/e2e/home.spec.ts`, `a11y.spec.ts` |
