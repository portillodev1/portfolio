import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const hook = join(import.meta.dirname, '../../scripts/hooks/commit-msg');

function runHook(message: string): number | null {
  const file = join(mkdtempSync(join(tmpdir(), 'commit-msg-')), 'MSG');
  writeFileSync(file, message);
  return spawnSync('bash', [hook, file], { encoding: 'utf8' }).status;
}

describe('hook commit-msg', () => {
  it('aceita mensagem em Conventional Commits sem atribuição', () => {
    expect(runHook('feat(hero): add metrics row\n\nCorpo opcional.\n')).toBe(0);
  });

  it('rejeita mensagem fora de Conventional Commits (BOOT-17)', () => {
    expect(runHook('added the hero section\n')).toBe(1);
  });

  it('rejeita tipo desconhecido (BOOT-17)', () => {
    expect(runHook('feature(hero): add metrics row\n')).toBe(1);
  });

  it('rejeita descrição terminada em ponto (BOOT-17)', () => {
    expect(runHook('fix(api): return 404 for unknown routes.\n')).toBe(1);
  });

  it('rejeita Co-Authored-By de IA (BOOT-18)', () => {
    const msg =
      'feat(api): add health endpoint\n\nCo-Authored-By: Claude <noreply@anthropic.com>\n';
    expect(runHook(msg)).toBe(1);
  });

  it('rejeita "Generated with Claude Code" (BOOT-18)', () => {
    const msg =
      'ci: run verify on push\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n';
    expect(runHook(msg)).toBe(1);
  });
});
