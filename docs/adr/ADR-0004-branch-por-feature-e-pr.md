# ADR-0004: Uma branch por feature e PR revisado pelo dono

- **Status**: aceito
- **Data**: 2026-12-02
- **Decisores**: Gabriel Portillo

## Contexto
Até a F1, o agente commitava direto na `main` e dava push com o ok do dono. Assim o dono
só via o resultado depois de ele já estar na `main`, sem um ponto de revisão do diff
inteiro. Na F2 o dono pediu para revisar cada feature antes de ela subir.

## Decisão
1. **Branch por feature:** cada feature do `ROADMAP.md` é feita em `feat/<slug>` (ex.:
   `feat/hero`), criada a partir da `main` atualizada. Ninguém commita nem dá push direto
   na `main`.
2. **PR para a `main`:** ao fim da feature (gates verdes e Verifier PASS), o agente dá push
   da branch e abre o PR, com o resumo, a verificação e como revisar.
3. **Revisão e merge pelo dono:** só o dono aprova e faz o merge. O agente nunca faz merge
   nem liga auto-merge.
4. **Autoria:** os commits e o PR saem só em nome do dono, sem `Co-Authored-By` nem
   qualquer atribuição a IA (hook `commit-msg`).
5. **Auto-fix desligado por padrão:** o agente só passa a corrigir sozinho falhas de CI e
   comentários de revisão num PR quando o dono pede, PR a PR.
6. **Limpeza depois do merge:** o `tasks.md` da feature só é apagado depois que o PR é
   mergeado, num commit da branch da feature seguinte.

## Alternativas consideradas
- **Commits direto na `main` com push sob pedido:** sem ponto de revisão do diff inteiro.
- **Um PR por tarefa:** PRs pequenos demais para o dono revisar o comportamento da feature.

## Consequências
- **Positivas**: o dono revisa cada feature inteira, e o CI (`verify.sh full`) roda no PR
  antes do merge.
- **Negativas / trade-offs**: a feature seguinte espera o merge da anterior, ou parte de
  uma branch que ainda não está na `main`.
- **Follow-ups**: o dono pode proteger a `main` no GitHub (Settings → Branches), exigindo
  PR e o check `verify` verde antes do merge.
