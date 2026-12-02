# rules/implementation.md — carregue em: feature nova, componente, página, endpoint

Regras testáveis. O estilo é do Prettier/ESLint; não repita estilo aqui.

## Conteúdo e design
- Todo texto visível vem de `src/content/content.json` via `import { content } from '~/lib/content'`.
  Nenhuma frase, número ou link de conteúdo escrito direto em `.astro`.
- Nunca altere números do `content.json` (vêm do CV). Mudança de conteúdo: pergunte ao dono.
- Campo novo no `content.json` → atualize o schema em `src/lib/content.ts` no mesmo commit.
- Cores, espaços, raios, fontes e curvas só por variável de `src/styles/tokens.css`
  (`var(--color-text-primary)`, `var(--space-4)`). Nada de hex, px solto de espaçamento ou
  `cubic-bezier` literal em componente.
- `tokens.css` é gerado: mude `docs/design/figma-export.json` e rode `scripts/tokens.sh`.
- Antes de um componente, abra **só** o arquivo dele em `docs/design/` (ver o índice).

## Astro e TypeScript
- Um componente do Figma = um arquivo em `src/components/<Nome>.astro`, com `interface Props`.
- Páginas são pré-renderizadas. Endpoint de API: `src/pages/api/*.ts` com
  `export const prerender = false` e resposta JSON com `content-type` explícito.
- JS no cliente só onde o design exige interação (tema, menu, IntersectionObserver), em
  `<script>` do próprio componente. A página precisa ser legível sem JS.
- Sem `any`; tipos de conteúdo saem do schema (`z.infer`).

## Acessibilidade (não negociável)
- Um único `h1`; `h2` por seção; `h3` por empresa/projeto; `h4` por entrega.
- Todo alvo interativo ≥ 44×44px; foco visível com `--color-focus-ring`.
- Ícones com `aria-hidden="true"`; o nome acessível vem do texto ou de `aria-label`.
- Animação só de `transform`/`opacity` e respeitando `prefers-reduced-motion`.

## Dependências
- Dependência nova → PARE e registre ADR em `docs/adr/`.
