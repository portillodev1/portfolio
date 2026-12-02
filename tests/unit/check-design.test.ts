import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const repo = join(import.meta.dirname, '../..');
const sensor = join(repo, 'scripts/design/check-design.mjs');
const FAIL = 'FAIL [design] use os tokens de src/styles/tokens.css';

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function fixture(files: Record<string, string>): string {
  const root = mkdtempSync(join(tmpdir(), 'design-'));
  roots.push(root);
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), body);
  }
  return root;
}

const check = (root: string) => spawnSync('node', [sensor, '--root', root], { encoding: 'utf8' });

const component = (css: string) => `---
const x = 1;
---

<a href="#conteudo">Pular</a>
<style>
  a {
    ${css}
  }
</style>
`;

describe('scripts/design/check-design.mjs', () => {
  it.each([
    ['hex de 3 dígitos', 'color: #fff;'],
    ['hex de 4 dígitos', 'color: #ffff;'],
    ['hex de 6 dígitos', 'color: #F7F9F8;'],
    ['hex de 8 dígitos', 'color: #F7F9F880;'],
    ['rgb(', 'color: rgb(0 0 0);'],
    ['rgba(', 'color: rgba(0, 0, 0, 0.5);'],
    ['hsl(', 'color: hsl(120 50% 50%);'],
    ['hsla(', 'color: hsla(120, 50%, 50%, 0.5);'],
    ['cubic-bezier(', 'transition: opacity 200ms cubic-bezier(0.23, 1, 0.32, 1);'],
  ])('sai 1 com FAIL [design] e arquivo:linha para %s num <style> (UI-25)', (_, css) => {
    const result = check(fixture({ 'src/components/Ruim.astro': component(css) }));
    expect(result.status).toBe(1);
    expect(result.stdout + result.stderr).toContain('src/components/Ruim.astro:8:');
    expect(result.stderr).toContain(FAIL);
  });

  it('sai 1 para cor literal num layout e no global.css (UI-25)', () => {
    const result = check(
      fixture({
        'src/layouts/Ruim.astro': component('color: #000;'),
        'src/styles/global.css': 'body {\n  color: rgb(0 0 0);\n}\n',
      }),
    );
    expect(result.status).toBe(1);
    const out = result.stdout + result.stderr;
    expect(out).toContain('src/layouts/Ruim.astro:8:');
    expect(out).toContain('src/styles/global.css:2:');
    expect(result.stderr).toContain(FAIL);
  });

  it('sai 0 quando o estilo usa só tokens e o #conteudo está fora do <style> (UI-25)', () => {
    const result = check(
      fixture({
        'src/components/Bom.astro': component(
          'color: var(--color-text-primary);\n    transition: opacity var(--dur-hover) var(--ease-out);',
        ),
        'src/styles/global.css': 'body {\n  color: var(--color-text-primary);\n}\n',
      }),
    );
    expect(result.status).toBe(0);
    expect(result.stderr).not.toContain('FAIL');
  });

  it('sai 0 no repositório real (UI-25)', () => {
    const result = spawnSync('node', [sensor], { encoding: 'utf8', cwd: repo });
    expect(result.status).toBe(0);
    expect(result.stderr).not.toContain('FAIL');
  });
});
