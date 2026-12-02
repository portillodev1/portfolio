# Componentes: ações e destaques

> Button, IconButton, NavLink, Tag e Metric. Índice: [README.md](README.md). Valores entre parênteses são tokens.

## Button
| Prop | Valores |
|---|---|
| `variant` | `primary`, `secondary`, `ghost` |
| `label` | texto (verbo + objeto, de 1 a 5 palavras) |
| `icon` | `arrow-right`, `arrow-up-right`, `download`, `mail` ou nenhum. Fica depois do texto, 20px, `aria-hidden`. |
| `href` | âncora ou URL. Externo: `target="_blank" rel="noopener"` com "(abre em nova aba)" visualmente oculto. |

**Medidas:**
- Padding 12px × 20px (`--space-3` × `--space-5`). No `ghost`, o padding horizontal é 4px (`--space-1`).
- Gap de 8px entre texto e ícone. Raio `--radius-md`. Altura mínima 44px.

**Cores por estado:**

| Estado | Primary | Secondary | Ghost |
|---|---|---|---|
| Default | fundo `action-primary`, texto e ícone `text-on-accent` | sem fundo, borda 1px `border-accent`, texto e ícone `text-accent` | sem fundo, texto e ícone `text-primary` |
| Hover | fundo `action-primary-hover` | fundo `bg-accent-subtle` | texto `text-accent` e sublinhado |
| Pressed | igual ao hover + `transform: scale(0.97)` | igual ao hover + `scale(0.97)` | igual ao hover + `scale(0.97)` |
| Focus (`:focus-visible`) | `outline: 2px solid var(--color-focus-ring); outline-offset: 2px` | igual | igual |

Não existe estado disabled: a página não tem ação indisponível.

## IconButton
- **Medidas:** 44×44px, raio `--radius-md`, ícone de 20px na cor `text-primary`.
- **Estados:** hover com fundo `bg-surface`; focus igual ao Button.
- **Botão de tema:** mostra lua no tema claro e sol no escuro. `aria-label` "Ativar modo escuro" ou "Ativar modo claro", com `aria-pressed`.
- **Botão de menu (mobile):** ícone menu ou fechar, com `aria-expanded` e `aria-controls="menu-mobile"`.

## NavLink
- **Tipografia e medidas:** `.t-button`, padding de 12px em cima e 8px embaixo, gap de 4px até o sublinhado.
- **Estados:**
  - Default: `text-secondary`.
  - Hover: `text-primary` e sublinhado de 1px `border-strong`.
  - Ativo (seção visível no scroll): `text-primary`, sublinhado de 2px `border-accent` e `aria-current="true"`.

## Tag
| Variante | Estilo |
|---|---|
| `stack` | `.t-caption`, padding 4×8, raio `--radius-sm`, fundo `bg-surface`, borda 1px `border-default`, texto `text-primary`. Não é clicável. |
| `status` | Igual ao `stack`, mas fundo `bg-accent-subtle`, texto `text-accent`, sem borda, ponto de 6px `text-accent` antes do texto. |
| `availability` | `.t-label`, sem fundo, ponto de 8px `text-accent`, texto `text-secondary`. |

## Metric (hero)
- **Estrutura:** borda superior de 1px `border-strong`, padding top de 16px, gap de 8px.
- **Conteúdo:** valor em `.t-metric` `text-accent`, descrição em `.t-body-s` `text-primary`, fonte em `.t-caption` `text-secondary`.
- **Layout:** 3 colunas iguais com gap de 32px no desktop; empilhadas com gap de 24px no mobile.
- **Movimento:** sem contagem animada.
- **Leitor de tela:** "−90%" usa o caractere U+2212, que é lido como "menos".
