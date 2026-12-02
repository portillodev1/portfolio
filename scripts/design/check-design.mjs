// Sensor de design (UI-25): cor e curva só por token de src/styles/tokens.css.
// Lê src/components/**/*.astro e src/layouts/**/*.astro (só o conteúdo de <style>) e
// src/styles/global.css. Uso: node scripts/design/check-design.mjs [--root <dir>]
// Sai 1 com "arquivo:linha: <regra>" por ocorrência e "FAIL [design] ..."; 0 se limpo.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RULES = [
  { name: 'cor hex literal', pattern: /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi },
  { name: 'rgb( literal', pattern: /\brgba?\(/gi },
  { name: 'hsl( literal', pattern: /\bhsla?\(/gi },
  { name: 'cubic-bezier( literal', pattern: /\bcubic-bezier\(/gi },
];

const args = process.argv.slice(2);
const rootFlag = args.indexOf('--root');
const root =
  rootFlag >= 0
    ? resolve(args[rootFlag + 1])
    : resolve(fileURLToPath(new URL('../..', import.meta.url)));

function astroFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.astro'))
    .map((entry) => join(entry.parentPath, entry.name));
}

/** Trechos a checar: [início no arquivo, texto]. */
function regions(file, text) {
  if (!file.endsWith('.astro')) return [[0, text]];
  return [...text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => [
    m.index + m[0].indexOf('>') + 1,
    m[1],
  ]);
}

const files = [
  ...astroFiles(join(root, 'src/components')),
  ...astroFiles(join(root, 'src/layouts')),
  join(root, 'src/styles/global.css'),
].filter((file) => existsSync(file));

const hits = [];
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  for (const [start, body] of regions(file, text)) {
    for (const rule of RULES) {
      for (const m of body.matchAll(rule.pattern)) {
        const line = text.slice(0, start + m.index).split('\n').length;
        hits.push(`${relative(root, file)}:${line}: ${rule.name} (${m[0]})`);
      }
    }
  }
}

if (hits.length > 0) {
  console.log(hits.join('\n'));
  console.error('\nFAIL [design] use os tokens de src/styles/tokens.css');
  process.exit(1);
}
