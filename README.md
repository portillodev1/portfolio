# portfolio

Site portfólio de Gabriel Portillo dos Santos, desenvolvedor back-end .NET.

Astro 7 com `@astrojs/node`: a Home é pré-renderizada no build e a API roda no mesmo
processo Node. O conteúdo vem de `src/content/content.json` e os tokens visuais são
gerados a partir do Figma.

## Rodar

```bash
npm ci
scripts/install-hooks.sh
npm run dev
```

Build de produção:

```bash
scripts/build.sh
node dist/server/entry.mjs
```

## Verificar

```bash
scripts/verify.sh quick   # tipos, lint, formatação, tokens, testes unitários
scripts/verify.sh full    # + build, e2e e acessibilidade (axe)
```

## Onde está o quê

- `AGENTS.md`: guia para agentes de código.
- `HARNESS.md`: guias, sensores e gates.
- `docs/design/`: o handoff de design da Home.
- `docs/adr/`: decisões de arquitetura.
- `.specs/`: roadmap, decisões e specs por feature.
