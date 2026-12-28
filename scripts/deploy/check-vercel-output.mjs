// Confere o build da Vercel (Build Output API v3) depois de `VERCEL=1 astro build` (ADR-0005).
// Uso: node scripts/deploy/check-vercel-output.mjs [--root <dir>]
// Sai 1 com "FAIL [vercel]" se a Home não estiver na raiz ou se /api/health não chegar a uma função.
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const rootIdx = process.argv.indexOf('--root');
const root = rootIdx >= 0 ? resolve(process.argv[rootIdx + 1]) : process.cwd();
const output = join(root, '.vercel/output');
const configPath = join(output, 'config.json');

const problems = [];
if (!existsSync(join(output, 'static/index.html'))) {
  problems.push('falta .vercel/output/static/index.html: a rota / daria 404');
}

const routes = existsSync(configPath)
  ? (JSON.parse(readFileSync(configPath, 'utf8')).routes ?? [])
  : [];
const health = routes.find((r) => r.src && r.dest && new RegExp(r.src).test('/api/health'));
if (!health || !existsSync(join(output, 'functions', `${health.dest}.func`))) {
  problems.push('nenhuma rota leva /api/health a uma função: a API daria 404');
}

if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  console.error('FAIL [vercel] confira o adaptador em astro.config.mjs (ADR-0005)');
  process.exit(1);
}
