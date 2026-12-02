import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PATHS } from '../../scripts/tokens/gen-tokens.mjs';

const repo = join(import.meta.dirname, '../..');
const generator = join(repo, 'scripts/tokens/gen-tokens.mjs');

function copyRepoTokens(): string {
  const root = mkdtempSync(join(tmpdir(), 'tokens-'));
  for (const file of [PATHS.source, PATHS.css, PATHS.dtcg] as string[]) {
    mkdirSync(join(root, file, '..'), { recursive: true });
    cpSync(join(repo, file), join(root, file));
  }
  return root;
}

function check(root: string) {
  return spawnSync('node', [generator, '--check', '--root', root], { encoding: 'utf8' });
}

describe('scripts/tokens.sh --check', () => {
  it('sai 0 quando tokens.css é igual à saída do gerador (BOOT-08)', () => {
    const result = spawnSync(join(repo, 'scripts/tokens.sh'), ['--check'], { encoding: 'utf8' });
    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
  });

  it('sai 1 com FAIL [tokens] quando tokens.css foi editado à mão (BOOT-09)', () => {
    const root = copyRepoTokens();
    const cssPath = join(root, PATHS.css);
    const edited = readFileSync(cssPath, 'utf8').replace('#F7F9F8', '#FFFFFF');
    writeFileSync(cssPath, edited);

    const result = check(root);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('FAIL [tokens]');
    expect(result.stderr).toContain(PATHS.css);
  });

  it('sai 1 quando o export do Figma mudou e tokens.css não foi regenerado (BOOT-09)', () => {
    const root = copyRepoTokens();
    const sourcePath = join(root, PATHS.source);
    const source = JSON.parse(readFileSync(sourcePath, 'utf8'));
    source.vars.Spacing['space/4'] = 18;
    writeFileSync(sourcePath, JSON.stringify(source));

    const result = check(root);

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('FAIL [tokens]');
  });
});
