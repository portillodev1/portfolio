# docs/adr/ — Architecture Decision Records

Uma decisão de arquitetura ou de dependência por arquivo (`ADR-NNNN-titulo.md`). ADRs são
imutáveis: para reverter, crie um novo com status "substitui ADR-NNNN".

| ADR | Decisão |
|---|---|
| [ADR-0001](ADR-0001-astro-node-projeto-unico.md) | Astro 7 + `@astrojs/node` num projeto único; TypeScript fixo em 6.0.x |
| [ADR-0002](ADR-0002-conteudo-tokens-fontes.md) | Conteúdo validado por Zod, tokens gerados do Figma, fontes `@fontsource` |
| [ADR-0003](ADR-0003-fonte-serifada-variavel.md) | Source Serif 4 variável (`opsz`), fiel ao Figma |
| [ADR-0004](ADR-0004-branch-por-feature-e-pr.md) | Uma branch por feature e PR revisado pelo dono; Auto-fix só sob pedido |
| [ADR-0005](ADR-0005-adaptador-vercel.md) | `@astrojs/vercel` no build da Vercel, `@astrojs/node` no local e no CI |

Gatilho: dependência nova ou decisão de arquitetura (ver BOUNDARIES no `AGENTS.md`).
Decisões operacionais menores ficam em `.specs/STATE.md` (`AD-NNN`).
