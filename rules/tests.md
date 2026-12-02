# rules/tests.md — carregue em: escrever ou ajustar testes

O agente não se autoavalia: quem decide "pronto" é `scripts/verify.sh`.

## Onde cada teste mora
| O que | Tipo | Onde | Roda com |
|---|---|---|---|
| Funções puras (schema, gerador de tokens, scripts) | unit (Vitest) | `tests/unit/*.test.ts` | `scripts/test.sh` |
| Rotas, comportamento da página, tema, teclado | e2e (Playwright) | `tests/e2e/*.spec.ts` | `scripts/test.sh --e2e` |
| Acessibilidade automática | e2e (axe) | `tests/e2e/a11y.spec.ts` | `scripts/test.sh --e2e` |

## Regras
- Todo critério de aceite da spec tem ao menos uma asserção com o valor que a spec define.
- Nome do teste descreve o comportamento: `'responde 404 para rota inexistente'`.
- Teste derivado da spec, nunca do código. Não enfraqueça, pule ou apague teste para passar.
- Bug corrigido entra com teste de regressão que falha sem o fix.
- e2e roda contra o servidor buildado (`node dist/server/entry.mjs`), não o dev server.
- Seção nova da página entra no `a11y.spec.ts` (claro e escuro), sem exceções de regra axe.
- axe e medidas de layout rodam depois de `document.getAnimations()` terminarem (estado final).
- Seletores por papel e nome acessível (`getByRole('heading', { level: 1 })`), não por classe.
- Sem rede externa: o site não faz request a terceiros.

## Exemplo
```ts
test('responde 404 para rota inexistente', async ({ request }) => {
  const res = await request.get('/nao-existe');
  expect(res.status()).toBe(404);
});
```
