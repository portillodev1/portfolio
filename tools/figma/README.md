# tools/figma — plugin local do arquivo "Portfólio"

Ferramentas usadas para montar o design no Figma e exportar os tokens. Não fazem parte do
site; ficam fora do lint e do Prettier.

- Arquivo: https://www.figma.com/design/KyBDwK3IKj93CNhNzZnKrB
- `scripts/`: um script do Plugin API por etapa (montagem das telas, tema escuro, notas,
  auditoria de acessibilidade, exportação de tokens).
- `plugin/`: plugin de desenvolvimento que roda esses scripts pelo menu
  Plugins → Development. `code.js` é gerado: rode `node tools/figma/plugin/build.mjs`.

## Atualizar os tokens do site depois de mudar o Figma
1. Figma desktop → Plugins → Development → Import plugin from manifest →
   `tools/figma/plugin/manifest.json` (uma vez).
2. Rode o comando **Exportar tokens** e copie o JSON do relatório.
3. Cole em `docs/design/figma-export.json`.
4. Rode `scripts/tokens.sh` e `scripts/verify.sh quick`; commite os três arquivos.
