import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const gateLib = join(import.meta.dirname, '../../scripts/lib/gate.sh');

function runStep(command: string) {
  const script = `source "${gateLib}"; run_step demo "rode o comando X" ${command}; echo continuou`;
  return spawnSync('bash', ['-c', script], { encoding: 'utf8' });
}

describe('run_step dos gates', () => {
  it('sai 1 e imprime FAIL [sensor] com a correção quando o sensor falha (BOOT-16)', () => {
    const result = runStep('false');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('FAIL [demo] rode o comando X');
    expect(result.stdout).not.toContain('continuou');
  });

  it('segue para o próximo passo quando o sensor passa (BOOT-15)', () => {
    const result = runStep('true');
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('continuou');
    expect(result.stderr).not.toContain('FAIL');
  });
});
