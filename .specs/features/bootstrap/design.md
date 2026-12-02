# Bootstrap Design

Decisões de stack em `docs/adr/ADR-0001` e `ADR-0002`. Aqui só o desenho do esqueleto.

## Estrutura

```
src/
  content/content.json      # textos (fonte: handoff de design)
  lib/content.ts            # schema Zod estrito + parseContent() + content (já validado)
  styles/tokens.css         # GERADO de docs/design/figma-export.json
  styles/global.css         # reset mínimo, fontes, body com tokens
  layouts/Base.astro        # <html lang="pt-BR">, script de tema inline, link de pular, <main id="conteudo">
  pages/index.astro         # h1 do hero (F2 completa o resto)
  pages/api/health.ts       # GET → {"status":"ok"}, prerender = false
scripts/                    # gates e utilitários (ver HARNESS.md)
  tokens/gen-tokens.mjs     # gerador; --check compara com o arquivo commitado
tests/
  unit/*.test.ts            # Vitest: conteúdo, tokens, hook de commit
  e2e/*.spec.ts             # Playwright contra o servidor buildado (node dist/server/entry.mjs)
```

## Fluxo de build e execução

1. `astro check` (tipos em `.ts` e `.astro`) → `astro build` pré-renderiza `/` e gera
   `dist/server/entry.mjs` com as rotas on-demand.
2. `src/lib/content.ts` chama `parseContent` no import: conteúdo inválido derruba o build.
3. Produção e e2e usam o mesmo comando: `node dist/server/entry.mjs` (`HOST`, `PORT`).

## Tema sem flash

Script inline e bloqueante no `<head>`, antes do CSS:

```js
try { const t = localStorage.getItem('theme');
  if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t; } catch {}
```

Sem tema salvo, o `tokens.css` segue `prefers-color-scheme`. O botão de tema é da F1.

## Gerador de tokens

`gen-tokens.mjs` vira módulo com `generate(exportJson) → { css, dtcg }` e CLI:
`--write` grava `src/styles/tokens.css` e `docs/design/tokens.json`; `--check` compara e
sai 1 com `FAIL [tokens] rode scripts/tokens.sh` se divergirem.

## Testes

| Camada | Ferramenta | Onde |
|---|---|---|
| Schema de conteúdo, gerador de tokens, hook de commit | Vitest | `tests/unit/` |
| Rotas, tema, link de pular, axe | Playwright + `@axe-core/playwright` (Chromium) | `tests/e2e/` |
