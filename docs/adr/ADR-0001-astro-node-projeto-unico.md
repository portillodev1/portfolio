# ADR-0001: Astro com adaptador Node num projeto único

- **Status**: aceito
- **Data**: 2026-12-02
- **Decisores**: Gabriel Portillo

## Contexto
O site é uma página única de leitura rápida (teste dos 30 segundos), com conteúdo vindo de
um JSON e quase nenhuma interatividade: tema, menu mobile e microinterações. O dono quer
front e back-end em Node + TypeScript, num único projeto, para facilitar. O back-end hoje
precisa só de endpoints pequenos (health; no futuro, talvez contato ou analytics).

## Decisão
Vamos usar **Astro 7** com **`@astrojs/node` em modo `standalone`**, em TypeScript:

- As páginas são pré-renderizadas no build (HTML estático, zero JS por padrão).
- Os endpoints de API ficam em `src/pages/api/*.ts` com `prerender = false` e rodam no
  mesmo processo Node (`node dist/server/entry.mjs`).
- Um `package.json`, um build, um deploy.

O **TypeScript fica fixo em 6.0.x** porque `typescript-eslint` aceita `<6.1.0` e
`@astrojs/check` aceita `^5 || ^6`. Suba a versão quando os dois aceitarem a 7.

## Alternativas consideradas
- **Fastify + Vite (front em TS puro)**: mais código de infraestrutura (servir estático,
  build do front, roteamento) para o mesmo resultado.
- **Next.js**: manda runtime React para uma página que quase não tem estado; mais JS no
  cliente e mais superfície.
- **Dois projetos (front e API separados)**: o dono pediu explicitamente um projeto único.

## Consequências
- **Positivas**: HTML pronto no primeiro byte (bom para SEO e para a nota de performance);
  componentes `.astro` mapeiam 1:1 para os componentes do Figma; `astro check` vira sensor
  de tipo também nos templates.
- **Negativas / trade-offs**: endpoints on-demand exigem um host com Node (não dá para
  publicar como site 100% estático enquanto houver API).
- **Follow-ups**: escolher o host (ADR futuro, junto com o domínio).
