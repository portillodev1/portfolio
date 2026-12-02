import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const verify = join(import.meta.dirname, '../../scripts/verify.sh');

// Troca o npx por um stub: os sensores reais não rodam, só a orquestração do verify.sh.
function runVerify(mode: 'quick' | 'full', failWhenFirstArgIs = '') {
  const bin = mkdtempSync(join(tmpdir(), 'npx-stub-'));
  const stub = join(bin, 'npx');
  writeFileSync(
    stub,
    `#!/usr/bin/env bash\n[[ "$1" == "${failWhenFirstArgIs}" ]] && exit 1\nexit 0\n`,
  );
  chmodSync(stub, 0o755);
  try {
    return spawnSync('bash', [verify, mode], {
      encoding: 'utf8',
      env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
    });
  } finally {
    rmSync(bin, { recursive: true, force: true });
  }
}

const stepsIn = (stdout: string) => [...stdout.matchAll(/^==> (\S+)/gm)].map((m) => m[1]);

describe('scripts/verify.sh', () => {
  it('quick roda tipos, lint, formatação, tokens e unit, nessa ordem, e imprime PASS (BOOT-15)', () => {
    const result = runVerify('quick');
    expect(result.status).toBe(0);
    expect(stepsIn(result.stdout)).toEqual(['types', 'lint', 'format', 'tokens', 'unit']);
    expect(result.stdout).toContain('PASS verify quick');
  });

  it('full acrescenta build e e2e ao quick (BOOT-15)', () => {
    const result = runVerify('full');
    expect(result.status).toBe(0);
    expect(stepsIn(result.stdout)).toEqual([
      'types',
      'lint',
      'format',
      'tokens',
      'unit',
      'build',
      'e2e',
    ]);
    expect(result.stdout).toContain('PASS verify full');
  });

  it('para no primeiro sensor que falha, sai 1 e imprime FAIL [sensor] (BOOT-16)', () => {
    const result = runVerify('quick', 'eslint');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('FAIL [lint]');
    expect(stepsIn(result.stdout)).toEqual(['types', 'lint']);
    expect(result.stdout).not.toContain('PASS');
  });
});
