# ADR-0005: Adaptador da Vercel no build de publicação, Node no local e no CI

- **Status**: aceito (define o host que o ADR-0001 deixou em aberto; o resto dele continua)
- **Data**: 2026-12-28
- **Decisores**: Gabriel Portillo

## Contexto
O projeto foi ligado à Vercel, e o deploy da `main` ficou "Ready", mas `/` e `/api/health`
respondiam 404. O build de lá usava `@astrojs/node`, que gera um servidor próprio em `dist/`.
A Vercel publicou essa pasta como arquivos estáticos: a Home só abria em
`/client/index.html`, e a API não rodava.

## Decisão
1. **Adaptador por ambiente:** com `VERCEL` definida (a Vercel define no build), o
   `astro.config.mjs` usa `@astrojs/vercel`. Sem ela, segue `@astrojs/node` em `standalone`.
2. **Regressão no gate:** `scripts/verify.sh full` faz também um build com `VERCEL=1`, e
   `scripts/deploy/check-vercel-output.mjs` exige a Home na raiz e `/api/health` ligada a uma
   função. O e2e continua no servidor Node.
3. **Conferência no preview:** mudança de adaptador, rota ou configuração de deploy só é dada
   como pronta depois de abrir `/` e `/api/health` no preview do PR.

## Alternativas consideradas
- **Só o adaptador da Vercel:** ele não gera um servidor local, e o e2e contra o build
  (`node dist/server/entry.mjs`) deixaria de existir.
- **Site 100% estático:** não precisaria de adaptador, mas perderia a API do ADR-0001.
- **Outro host com Node:** manteria um build só, mas a Vercel já está ligada ao repositório e
  gera um preview por PR.

## Consequências
- **Positivas**: `/` e `/api/health` funcionam na Vercel, e o gate pega a volta do 404.
- **Negativas / trade-offs**: são dois adaptadores para manter, e o e2e não roda sobre o build
  da Vercel. O `npm audit` ganha um alerta (`path-to-regexp`), usado só durante o build.
- **Follow-ups**: domínio, PDF do CV e foto (F8).
