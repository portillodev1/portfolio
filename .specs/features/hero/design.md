# Hero — Design

Layout da seção: `docs/design/sections-theme-motion.md` (linha Hero e tabela Movimento).
Componentes: Metric em `docs/design/components-actions.md`, Photo em `components-blocks.md`.

## Componentes novos (`src/components/`)

| Componente | Props | Notas |
|---|---|---|
| `Photo.astro` | `src?`, `alt`, `width`, `height` | Sem `src`: `div` decorativo `bg-surface`, `aspect-ratio: 4 / 5`, borda `border-default`, raio `radius-md`. Com `src`: `<img loading="eager">` |
| `Metric.astro` | `valor`, `descricao`, `fonte` | `li` com borda superior `border-strong`, `padding-top: var(--space-4)`, gap `space-2`; `.t-metric` accent, `.t-body-s`, `.t-caption` secondary |
| `Hero.astro` | — | Lê `content.pessoa` e `content.hero`; substitui o h1 solto em `index.astro` |

## Título em duas linhas

`src/lib/heading.ts`: `splitHeading(text) → [antes, depois] | [text]`, cortando depois da
primeira vírgula (a vírgula fica na primeira parte; o espaço seguinte some). `Hero.astro`
renderiza `antes<br />depois`. `text-wrap: balance` no h1 evita palavra sozinha no mobile.

## Layout

- **Desktop (≥ 64rem):** `section.hero` com `padding-block: var(--space-24) var(--space-20)`,
  conteúdo limitado a `--layout-content-max`. Linha 1 = grid `1fr auto`, gap `space-16`,
  `align-items: end`: coluna de texto (gap `space-6`) e Photo 320×400. Linha 2 = `ul` de
  métricas em grid de 3 colunas `1fr`, gap `space-8`, `margin-top: var(--space-20)`.
- **Mobile:** `padding-block: var(--space-10) var(--space-16)`; coluna única; Photo 96×120
  antes da Tag (`order`), botões `full`, métricas empilhadas com gap `space-6`.
- Posicionamento: `.t-body-l`, `text-primary`, `max-width: 40rem` (o handoff não pede cor
  secundária aqui).

## Entrada (CSS puro)

```css
@keyframes hero-in { from { opacity: 0; transform: translateY(0.5rem); } }
@keyframes hero-fade { from { opacity: 0; } }
:global(html.js) .enter { animation: hero-in var(--dur-hero) var(--ease-out) both;
  animation-delay: var(--delay); }
@media (prefers-reduced-motion: reduce) {
  :global(html.js) .enter { animation-name: hero-fade; animation-duration: var(--dur-exit); } }
```

Cada bloco recebe `class="enter"` e `style="--delay: 40ms"` (0, 40, 90, 130, 180ms). Sem
`html.js` não há animação (HERO-17).

## Testes

| ACs | Como | Onde |
|---|---|---|
| HERO-04 | Vitest em `splitHeading` | `tests/unit/heading.test.ts` |
| HERO-08, 10, 12, 13 | Vitest + Container API | `tests/unit/components/{Metric,Photo}.test.ts` |
| HERO-01..03, 05..07, 09, 14 | Playwright em 1440×900 e 390×844 | `tests/e2e/hero.spec.ts` |
| HERO-15..18 | Playwright: `element.getAnimations()` e keyframes; `javaScriptEnabled: false`; `reducedMotion: 'reduce'` | `tests/e2e/hero.spec.ts` |
| HERO-11, 19 | Playwright: Tab e caixas ≥ 44px em `main` | `tests/e2e/a11y.spec.ts` |
