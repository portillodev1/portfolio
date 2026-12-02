# Design: handoff da Home

Spec visual da Home, aprovada no Figma em 02/12/2026. Está dividida em arquivos curtos;
abra só o que a tarefa pede.

- **Arquivo Figma:** https://www.figma.com/design/KyBDwK3IKj93CNhNzZnKrB
- **Frames:** [Desktop claro](https://www.figma.com/design/KyBDwK3IKj93CNhNzZnKrB?node-id=10-204) ·
  [Desktop escuro](https://www.figma.com/design/KyBDwK3IKj93CNhNzZnKrB?node-id=13-993) ·
  [Mobile claro](https://www.figma.com/design/KyBDwK3IKj93CNhNzZnKrB?node-id=13-495) ·
  [Mobile escuro](https://www.figma.com/design/KyBDwK3IKj93CNhNzZnKrB?node-id=13-1421) ·
  [Componentes](https://www.figma.com/design/KyBDwK3IKj93CNhNzZnKrB?node-id=0-1)

## Quick reference

| Preciso de… | Abra |
|---|---|
| Cores, espaçamento, raios, classes de texto | [tokens.md](tokens.md) |
| Button, IconButton, NavLink, Tag, Metric | [components-actions.md](components-actions.md) |
| SectionHeader, ExperienceEntry, DeliveryItem, ProjectCard, NavBar, Footer, Photo | [components-blocks.md](components-blocks.md) |
| Layout de cada seção, tema claro/escuro, microinterações | [sections-theme-motion.md](sections-theme-motion.md) |
| Regras de conteúdo, casos de borda, acessibilidade, ícones, pendências | [content-a11y.md](content-a11y.md) |

## Arquivos de dados

| Arquivo | O que é |
|---|---|
| `figma-export.json` | Retrato das variáveis e estilos do Figma. Fonte única dos tokens; como reexportar: `tools/figma/README.md`. |
| `tokens.json` | Tokens no formato W3C DTCG. Gerado. |
| `../../src/styles/tokens.css` | Variáveis CSS usadas pelo site. Gerado por `scripts/tokens.sh`; não edite à mão. |
| `../../src/content/content.json` | Todos os textos da página. Validado por schema no build. |

## Visão geral

Página única: Home com navegação por âncoras. O leitor é um recrutador ou tech lead que
fica cerca de 30 segundos e precisa sair sabendo quem é o Gabriel, qual é a stack dele e o
que ele entregou. Por isso:

- O hero ocupa a primeira tela sozinho, com nome, cargo e 3 resultados numéricos.
- Na experiência, só resultado com número aparece em tamanho grande. Entregas sem número
  mostram a ordem (02, 03) em texto pequeno.
- Nada de conteúdo escondido esperando o scroll.

## Layout e breakpoints

| Breakpoint | Largura | Margem lateral | Padding vertical das seções | Gap entre blocos | Tipografia |
|---|---|---|---|---|---|
| Mobile | < 768px (desenhado em 390) | 20px | 80px | 40px | tokens `mobile/*` |
| Tablet | 768–1023px | 40px (recomendação, não desenhado) | 80px | 40px | tokens `mobile/*` |
| Desktop | ≥ 1024px (desenhado em 1440) | 120px | 128px | 64px | tokens `desktop/*` |

- **Largura máxima do conteúdo:** `--layout-content-max` (1200px), centralizada.
- **Nomes responsivos:** use os nomes sem breakpoint (`--font-size-display-xl`,
  `--layout-page-margin`); o `tokens.css` troca os valores por media query.
- **Unidades:** rem (16px = 1rem), para respeitar o zoom do usuário.

**Estrutura da página, em ordem:** `header` com a NavBar fixa no topo; `main` com Hero,
Sobre (`#sobre`), Experiência (`#experiencia`), Projetos (`#projetos`) e Contato
(`#contato`); `footer`.
