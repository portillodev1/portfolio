# ADR-0003: Source Serif 4 variável, com tamanho óptico

- **Status**: aceito (substitui só a parte de fontes serifadas do ADR-0002)
- **Data**: 2026-12-02
- **Decisores**: Gabriel Portillo

## Contexto
Na F2, o h1 do hero ocupava 3 linhas em 1440px, e no Figma são 2. A causa é a fonte: o
Figma usa o Source Serif 4 com tamanho óptico (`opsz`) automático, que estreita as letras em
tamanhos grandes. O pacote estático `@fontsource/source-serif-4` só traz o desenho de texto
corrido. Medido em 64px, "desenvolvedor back-end .NET" ocupa 868px no estático e 736px no
variável, e a coluna de texto tem 816px.

## Decisão
Vamos usar `@fontsource-variable/source-serif-4` (`opsz.css`, eixos peso e tamanho óptico)
no lugar do pacote estático. O token `--font-family-display` passa a listar
`"Source Serif 4 Variable"` antes do nome estático. `font-optical-sizing: auto` (padrão do
navegador) escolhe o desenho certo para cada tamanho, como no Figma.

## Alternativas consideradas
- **Manter o estático e aceitar 3 linhas**: diverge do Figma em todos os títulos serifados.
- **Reduzir o corpo do h1**: muda o token aprovado no Figma (64/68).

## Consequências
- **Positivas**: títulos, métricas e wordmark ficam com o mesmo desenho do Figma.
- **Negativas / trade-offs**: o arquivo variável é maior que um peso estático (só o
  subconjunto latino é baixado pelo navegador).
- **Follow-ups**: nenhum.
