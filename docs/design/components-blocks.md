# Componentes: blocos

> SectionHeader, ExperienceEntry, DeliveryItem, ProjectCard, NavBar, Footer e Photo. Índice: [README.md](README.md).

## SectionHeader
- **Estrutura:** coluna com gap de 16px.
- **Rótulo:** `.t-label` `text-secondary`, texto e não título (pode ter `aria-hidden` se repetir o h2).
- **Título:** h2 em `.t-display-l`.
- **Descrição opcional:** `.t-body-l` `text-secondary`, até 720px de largura.

## ExperienceEntry
Um por empresa, dentro de um `article`.
- **Topo:** borda de 1px `border-strong`, padding top de 40px (32px no mobile).
- **Desktop:** duas colunas. Cabeçalho de 320px à esquerda, gap de 64px, lista de entregas à direita.
- **Mobile:** uma coluna com gap de 24px.
- **Cabeçalho (gap 8px):**
  - empresa: h3 `.t-display-m`;
  - cargo: `.t-body-m`;
  - período e modelo: `.t-caption` `text-secondary`, em `<time>`;
  - contexto opcional: `.t-body-s` `text-secondary`. Some quando `contexto` é `null`.
- **Rodapé:** linha "Também" em `.t-body-s` `text-secondary`, opcional.
- **Entregas:** quantidade livre, de 1 em diante. O Figma mostra até 3.

## DeliveryItem
Uma entrega, dentro de um `li`.
- **Topo:** borda de 1px `border-default`, padding vertical de 32px (24px no mobile).
- **Desktop:** linha com coluna de 176px para o número e gap de 32px.
- **Mobile:** coluna com gap de 16px.
- **Número:**
  - Com `metrica`: `.t-metric` `text-accent`.
  - Sem `metrica`: o número de ordem com dois dígitos ("02") em `.t-label` `text-secondary`.
- **Título:** h4 `.t-heading`.
- **Linhas Problema, O que fiz e Resultado:** use `dl`, com `dt` em `.t-label` `text-secondary` e `dd` em `.t-body-m`.
  - Desktop: lado a lado, `dt` com 112px, gap de 16px.
  - Mobile: empilhados, gap de 4px.
  - Sem `problema`: a linha Problema não aparece.

## ProjectCard
- **Estrutura:**
  - Card inteiro é um `article`.
  - Largura de 384px no desktop (grade de 3 colunas, gap de 24px, com quebra de linha) e 100% no mobile.
  - Padding de 32px, gap de 20px, raio `--radius-md`, fundo `bg-page`, borda 1px `border-default`.
- **Conteúdo, em ordem:**
  - Tag `status` (opcional);
  - nome em h3 `.t-display-m`;
  - descrição em `.t-body-m` `text-secondary`;
  - tags `stack` com gap de 8px e quebra de linha;
  - links Ghost "Ver código no GitHub" e "Ver demo".
- **Demo:** "Ver demo" só aparece quando `demo` não é `null`.
- **Hover:** borda `border-accent`, nome `text-accent`, `translateY(-2px)`.
- **Clique:** o link "Ver código no GitHub" é o alvo principal. Para tornar o card todo clicável, estenda a área desse link com `::after`. Não envolva o card num `<a>`, porque há dois links dentro.

## NavBar
- **Fundo:** `bg-page`, borda inferior de 1px `border-default`. Fixa (`position: sticky; top: 0`).
- **Desktop:**
  - Padding de 16px × margem da página.
  - À esquerda, o wordmark. À direita, gap de 24px entre: links (gap de 32px), botão de tema e Button `secondary` "Baixar CV".
- **Mobile:**
  - Padding de 8px × 20px.
  - Wordmark, botão de tema e botão de menu, com gap de 8px.
- **Menu aberto (mobile):**
  - Painel abaixo da barra, com padding de 8px em cima, 24px embaixo e 20px nas laterais.
  - Links ocupando a largura toda (gap de 8px) e Button `primary` "Baixar CV (PDF)" de largura total.
  - `Esc` fecha o menu e devolve o foco ao botão de menu.

## Footer
- **Estrutura:** borda superior de 1px `border-default`, padding vertical de 40px (32px no mobile).
- **Desktop:** assinatura em `.t-body-s` `text-secondary` à esquerda e links Ghost (GitHub, LinkedIn, E-mail, com ícone `arrow-up-right`) à direita, com gap de 24px.
- **Mobile:** tudo empilhado, com gap de 16px entre a assinatura e os links e de 8px entre os links.

## Photo
- **Proporção:** 4:5. 320×400px no desktop (coluna direita do hero) e 96×120px no mobile (acima do selo).
- **Acabamento:** raio `--radius-md`, borda 1px `border-default`.
- **Imagem:** `alt="Gabriel Portillo dos Santos"`, `loading="eager"` porque está na primeira tela, com `width` e `height` explícitos.
