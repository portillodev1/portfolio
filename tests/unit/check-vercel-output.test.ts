import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const script = join(import.meta.dirname, '../../scripts/deploy/check-vercel-output.mjs');
const HEALTH_ROUTE = { src: '^/api/health/?$', dest: '_render' };

let root: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'vercel-output-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function output({ home = true, routes = [HEALTH_ROUTE] as object[], render = true } = {}) {
  const dir = join(root, '.vercel/output');
  mkdirSync(join(dir, 'static'), { recursive: true });
  if (home) writeFileSync(join(dir, 'static/index.html'), '<html></html>');
  if (render) mkdirSync(join(dir, 'functions/_render.func'), { recursive: true });
  writeFileSync(join(dir, 'config.json'), JSON.stringify({ version: 3, routes }));
}

const check = () => spawnSync('node', [script, '--root', root], { encoding: 'utf8' });

describe('check-vercel-output', () => {
  it('sai 0 quando a Home está na raiz e /api/health chega a uma função', () => {
    output();
    expect(check().status).toBe(0);
  });

  it('sai 1 quando não há saída da Vercel (adaptador Node: o 404 de produção)', () => {
    const result = check();
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('a rota / daria 404');
    expect(result.stderr).toContain('a API daria 404');
    expect(result.stderr).toContain('FAIL [vercel]');
  });

  it('sai 1 quando a Home não está na raiz', () => {
    output({ home: false });
    const result = check();
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('a rota / daria 404');
    expect(result.stderr).not.toContain('a API daria 404');
  });

  it.each([
    ['nenhuma rota casa com /api/health', { routes: [] }],
    ['a função de destino não existe', { render: false }],
  ])('sai 1 quando %s', (_, options) => {
    output(options);
    const result = check();
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('a API daria 404');
    expect(result.stderr).not.toContain('a rota / daria 404');
  });
});
