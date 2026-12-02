# Seções, tema e movimento

> Índice: [README.md](README.md).

## 5. Seções

| Seção | Desktop | Mobile |
|---|---|---|
| Hero | Padding de 96px em cima e 80px embaixo. Linha com o texto à esquerda e a foto à direita, alinhados pela base, gap de 64px. Abaixo, as 3 métricas, a 80px. Texto em coluna com gap de 24px: Tag `availability`, h1, posicionamento (640px de largura), botões (gap de 12px). | Padding de 40px em cima e 64px embaixo. Foto, selo, h1, texto e botões de largura total, empilhados. Métricas empilhadas. |
| Sobre | Borda superior `border-default`. SectionHeader sem descrição. Duas colunas com gap de 64px: bio de 560px com a formação 32px abaixo, e a stack em 2 grupos (gap de 40px). Cada grupo tem rótulo `.t-label` e tags com gap de 8px. | Uma coluna com gap de 40px. |
| Experiência | SectionHeader com descrição e 4 ExperienceEntry com gap de 64px. | Gap de 40px. |
| Projetos | SectionHeader com descrição e grade de cards. | Cards com largura total. |
| Contato | SectionHeader com descrição e e-mail em `.t-display-m` (link `mailto:`). Botões Primary "Enviar e-mail" (ícone mail) e Ghost LinkedIn e GitHub, em linha com gap de 24px. | E-mail em `.t-heading`. Botões empilhados com gap de 8px, o Primary com largura total. |

A ordem das empresas é a do `content.json`, da mais recente para a mais antiga. Dentro de cada empresa, a entrega com número vem primeiro.


## 6. Tema claro e escuro

1. **Tema inicial:** segue `prefers-color-scheme`. O `tokens.css` já cobre isso.
2. **Escolha do usuário:** o botão de tema grava `data-theme="dark"` ou `"light"` no `<html>` e salva em `localStorage`.
3. **Sem flash:** um script inline no `<head>` aplica o tema salvo antes da primeira pintura.
4. **Troca de tema:** as cores mudam sem transição. Só o ícone anima (ver Movimento).
5. **Figma:** o arquivo tem os dois temas em coleções separadas (`Color/Light` e `Color/Dark`) porque o plano Starter não permite modos. No código, é um único conjunto de variáveis.


## 7. Movimento

Curvas e durações estão em `tokens.css` (`--ease-out`, `--ease-in-out`, `--ease-drawer`, `--dur-*`). Só `transform` e `opacity` animam, e hover só vale em `@media (hover: hover) and (pointer: fine)`.

| Elemento | Gatilho | Animação | Duração | Curva |
|---|---|---|---|---|
| Botão | hover | cor de fundo, da borda e do texto | 200ms | ease |
| Botão, IconButton, card | press (`:active`) | `scale(0.97)` (no card: `translateY(0) scale(0.99)`, 120ms) | 160ms | `--ease-out` |
| Foco | `:focus-visible` | anel aparece na hora | 0 | — |
| Ghost e NavLink | hover | sublinhado `scaleX(0→1)`, origem à esquerda | entra 200ms, sai 150ms | `--ease-out` |
| NavLink ativo | scroll (IntersectionObserver) | sublinhado passa para o link da seção visível | 250ms | `--ease-in-out` |
| ProjectCard | hover | `translateY(-2px)`, borda e nome com a cor de destaque, seta com `translate(2px,-2px)` | 200ms | `--ease-out` |
| Hero | carregamento, uma vez | `opacity 0→1` e `translateY(8px→0)` em cascata: selo 0ms, h1 40ms, texto 90ms, botões 130ms, métricas 180ms | 400ms | `--ease-out` |
| SectionHeader | entra na tela, uma vez (margem -15%) | rótulo e título com `opacity` e `translateY(8px)`. O resto do conteúdo não anima. | 300ms | `--ease-out` |
| Ícone de tema | clique | `opacity`, `rotate(-45°→0)` e `scale(0.9→1)` | 200ms | `--ease-out` |
| Menu mobile | abrir | painel com `opacity` e `translateY(-8px→0)`; links em cascata de 40ms | 240ms | `--ease-drawer` |
| Menu mobile | fechar | inverso da abertura | 180ms | `--ease-out` |
| Ícone menu/fechar | clique | crossfade com `blur(2px)` | 150ms | ease |

Com `prefers-reduced-motion: reduce`, todo `transform` é removido e ficam só `opacity` e cor, em 150ms. Nada pode ficar invisível esperando animação.
