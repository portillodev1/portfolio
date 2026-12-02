# Tokens

> Parte do handoff de design. Índice: [README.md](README.md). Valores gerados em `src/styles/tokens.css`.

### Cor (semântica)

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--color-bg-page` | #F7F9F8 | #0D1716 | Fundo da página, da nav e dos cards |
| `--color-bg-surface` | #EBF0EE | #132120 | Tag de stack, hover do IconButton, foto vazia |
| `--color-bg-accent-subtle` | #DCEBEC | #12343A | Tag de status, hover do Secondary |
| `--color-text-primary` | #14201F | #E6EEEC | Títulos e texto principal |
| `--color-text-secondary` | #4E5C5B | #93A3A1 | Texto de apoio, rótulos, período |
| `--color-text-accent` | #06525C | #5FC4C9 | Métricas, links em hover, Secondary |
| `--color-text-on-accent` | #FFFFFF | #0D1716 | Texto e ícone sobre o botão principal |
| `--color-border-default` | #D5DEDB | #223533 | Divisórias entre entregas, borda de card e nav |
| `--color-border-strong` | #14201F | #E6EEEC | Linha no topo de cada empresa e de cada métrica do hero |
| `--color-border-accent` | #06525C | #5FC4C9 | Borda do Secondary, card em hover, NavLink ativo |
| `--color-action-primary` | #06525C | #5FC4C9 | Fundo do botão principal |
| `--color-action-primary-hover` | #043F47 | #86D6DA | Hover e press do botão principal |
| `--color-focus-ring` | #14201F | #E6EEEC | Anel de foco |

Os tokens `--color-bg-inverse` e `--color-text-on-inverse` estão reservados e não aparecem na Home.

### Espaçamento, raio e tipografia

- **Espaçamento:** base 4px. Tokens `--space-1` (4px), `-2` (8), `-3` (12), `-4` (16), `-5` (20), `-6` (24), `-8` (32), `-10` (40), `-12` (48), `-16` (64), `-20` (80), `-24` (96), `-32` (128).
- **Raio:** `--radius-sm` (2px, tags), `--radius-md` (4px, botões e cards), `--radius-full`.
- **Fontes:** carregue Source Serif 4 (400), Libre Franklin (400 e 500) e IBM Plex Mono (400 e 500), auto-hospedadas via `@fontsource` com `font-display: swap` (ADR-0002, substitui o Google Fonts do handoff original).

| Classe | Fonte | Desktop | Mobile | Uso |
|---|---|---|---|---|
| `.t-display-xl` | Serif 400, -2% | 64/68 | 44/48 | h1 |
| `.t-display-l` | Serif 400, -1,5% | 48/54 | 34/40 | h2 das seções |
| `.t-display-m` | Serif 400, -1% | 32/38 | 26/32 | Nome da empresa (h3), nome do projeto, e-mail |
| `.t-metric` | Serif 400, -2% | 48/52 | 36/40 | Números de resultado |
| `.t-heading` | Sans 500, -0,5% | 20/28 | 18/26 | Título da entrega (h4) |
| `.t-body-l` | Sans 400 | 20/32 | 18/28 | Posicionamento, bio, descrição de seção |
| `.t-body-m` | Sans 400 | 16/26 | 16/26 | Texto das entregas, descrição do card |
| `.t-body-s` | Sans 400 | 14/22 | 14/22 | Contexto da empresa, "Também", descrição da métrica |
| `.t-button` | Sans 500 | 15/20 | 15/20 | Botões e links da nav |
| `.t-label` | Mono 500, 6%, maiúsculas | 13/18 | 13/18 | Rótulos ("01 · Sobre", "Problema", número de ordem) |
| `.t-caption` | Mono 400, 2% | 12/16 | 12/16 | Período, fonte da métrica, tags |
| `.t-wordmark` | Serif 400, -1% | 22/28 | 22/28 | Nome na nav |
