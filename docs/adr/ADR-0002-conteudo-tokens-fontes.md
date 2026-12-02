# ADR-0002: Conteúdo em JSON com schema, tokens gerados e fontes auto-hospedadas

- **Status**: aceito
- **Data**: 2026-12-02
- **Decisores**: Gabriel Portillo

## Contexto
O handoff de design entrega três fontes de verdade: `content.json` (todos os textos, com
números tirados do CV), `figma-export.json` (variáveis do Figma) e a escolha de fontes
(Source Serif 4, Libre Franklin, IBM Plex Mono via Google Fonts). Um agente que edita o
site não pode inventar números, nem divergir dos tokens do Figma.

## Decisão
1. **Conteúdo:** `src/content/content.json` é validado por um schema **Zod** no build. Se o
   JSON violar o schema, o build falha com o caminho do campo. Os componentes recebem o
   objeto já tipado; nenhum texto de conteúdo fica escrito direto no template.
2. **Tokens:** `src/styles/tokens.css` e `docs/design/tokens.json` são **gerados** a partir
   de `docs/design/figma-export.json` por `scripts/tokens.sh`. O gate roda o gerador em modo
   `--check` e falha se o arquivo commitado divergir.
3. **Fontes:** auto-hospedadas com pacotes **`@fontsource`** (mesmas famílias e pesos), em
   vez do Google Fonts.

## Alternativas consideradas
- **Content Collections do Astro**: pensadas para coleções de arquivos; o conteúdo aqui é
  um objeto único. Um schema Zod direto é mais simples e testável com Vitest.
- **Editar `tokens.css` à mão**: diverge do Figma em silêncio.
- **Google Fonts por CDN**: requisição a terceiro (privacidade/LGPD) e uma conexão extra
  no caminho crítico.

## Consequências
- **Positivas**: conteúdo e tokens viram sensores computacionais; nenhum request externo.
- **Negativas / trade-offs**: as fontes entram no bundle (só os pesos usados).
- **Follow-ups**: quando o Figma mudar, exportar pelo plugin e rodar `scripts/tokens.sh`.
