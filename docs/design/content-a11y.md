# Conteúdo, casos de borda, acessibilidade e recursos

> Índice: [README.md](README.md).

## 8. Conteúdo e casos de borda

- **Fonte do conteúdo:** todo texto vem do `content.json`. Não reescreva os números: eles vêm do cv.md do career-ops.
- **Nomes longos de empresa:** o h3 quebra linha normalmente, sem truncar. O cabeçalho de 320px aguenta cerca de 2 linhas de "Display M".
- **Muitas entregas:** a lista cresce sem limite. No mobile, cada entrega tem de 400 a 500px de altura. Se a página ficar longa demais, a primeira coisa a cortar é a linha "Também" no mobile; o resto continua igual.
- **Entrega sem `problema` ou sem `metrica`:** a linha Problema some, e o número de ordem entra no lugar da métrica.
- **Projetos:**
  - 1 projeto: o card fica alinhado à esquerda, sem centralizar.
  - De 2 a N: a grade quebra linha a cada 3.
  - Nenhum: a seção Projetos não é renderizada.
- **Sem demo:** o link "Ver demo" não é renderizado.
- **Foto ausente:** mostre o bloco `bg-surface` com a mesma proporção, para não deslocar o layout. Não mostre ícone quebrado.
- **CV:** o caminho `cv_pdf` no `content.json` é provisório. Ainda falta decidir o nome final do PDF (a base é `output/cv-gabriel-portillo-dos-santos-completo.pdf` no career-ops).
- **Sem JavaScript:** a página é legível. O tema segue o sistema, o menu mobile vira lista visível (`<noscript>` ou `details`) e não há animação de entrada.
- **E-mail:** o link `mailto:` mostra o endereço completo. Se quiser, adicione um botão "Copiar e-mail" que diz "E-mail copiado" em `aria-live="polite"`.


## 9. Acessibilidade

- **Marcos:**
  - O primeiro elemento focável é "Pular para o conteúdo", que leva ao `main`.
  - Estrutura `header` (com `nav aria-label="Principal"`), `main` e `footer`.
- **Títulos:** um único h1 (hero); h2 por seção; h3 por empresa e por projeto; h4 por entrega.
- **Ordem de foco:**
  1. Link de pular.
  2. Wordmark (link para o topo).
  3. Links da nav.
  4. Botão de tema.
  5. Baixar CV.
  6. Botões do hero.
  7. Links dos projetos.
  8. Botões de contato.
  9. Links do rodapé.
- **Contraste:** medido no Figma, nenhum texto abaixo de 6,07:1 (claro) ou 6,31:1 (escuro). O anel de foco tem 15:1 contra o fundo.
- **Alvos de toque:** no mínimo 44×44px, com 8px ou mais entre alvos vizinhos no mobile.
- **Ícones:** todos decorativos (`aria-hidden="true"`), porque o nome está no texto ou no `aria-label`.
- **Zoom:** tudo em rem, sem altura fixa em blocos de texto. A 200% não pode haver rolagem horizontal.


## 10. Recursos

- **Ícones:** Feather (os mesmos do Simple Design System no Figma). São `arrow-right`, `arrow-up-right`, `download`, `mail`, `sun`, `moon`, `menu` e `x`, todos com stroke de 1.75px e cor `currentColor`.
- **Fontes:** as famílias e pesos de [tokens.md](tokens.md), auto-hospedadas via `@fontsource` (ADR-0002).
- **Foto:** ainda falta, você fornece. 4:5, mínimo de 640×800px para tela retina, WebP ou AVIF.

## 11. Pendências fora do design

- Domínio e URL final do site.
- Nome final do PDF do CV.
- Foto.
- Versão em inglês (fora do escopo deste handoff).
