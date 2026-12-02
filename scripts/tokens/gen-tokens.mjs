// Gera src/styles/tokens.css e docs/design/tokens.json (W3C DTCG) a partir de
// docs/design/figma-export.json, o retrato das variáveis do Figma "Portfólio".
// Uso: node scripts/tokens/gen-tokens.mjs [--write|--check] [--root <dir>]
//   --write (padrão): grava os dois arquivos
//   --check: sai 1 com "FAIL [tokens]" se os arquivos commitados divergirem do gerador
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PATHS = {
  source: 'docs/design/figma-export.json',
  css: 'src/styles/tokens.css',
  dtcg: 'docs/design/tokens.json',
};

const css = (n) => '--' + n.replace(/\//g, '-');
const prim = (n) => '--primitive-' + n.replace(/\//g, '-');
const px = (v) => `${v / 16}rem`;
const ref = (v) =>
  typeof v === 'string' && v.startsWith('{') ? `var(${prim(v.slice(1, -1))})` : v;

const MOTION = {
  '--ease-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
  '--ease-in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
  '--ease-drawer': 'cubic-bezier(0.32, 0.72, 0, 1)',
  '--dur-press': '160ms',
  '--dur-hover': '200ms',
  '--dur-exit': '150ms',
  '--dur-enter': '300ms',
  '--dur-hero': '400ms',
  '--dur-menu-open': '240ms',
  '--dur-menu-close': '180ms',
};

/** Converte o export do Figma em { css, dtcg } (strings prontas para gravar). */
export function generate({ vars, textStyles }) {
  const T = vars.Typography,
    LY = vars.Layout;
  const responsive = ['display-xl', 'display-l', 'display-m', 'metric', 'heading', 'body-l'];
  let out = `/* GERADO por scripts/tokens/gen-tokens.mjs a partir do Figma "Portfólio". Não edite à mão. */\n\n:root {\n  /* Primitivas */\n`;
  for (const [k, v] of Object.entries(vars.Primitives)) out += `  ${prim(k)}: ${v};\n`;
  out += `\n  /* Cor semântica: tema claro (padrão) */\n`;
  for (const [k, v] of Object.entries(vars['Color/Light'])) out += `  ${css(k)}: ${ref(v)};\n`;
  out += `\n  /* Espaçamento (base 4px) */\n`;
  for (const [k, v] of Object.entries(vars.Spacing)) out += `  ${css(k)}: ${px(v)};\n`;
  out += `\n  /* Raios */\n`;
  for (const [k, v] of Object.entries(vars.Radius))
    out += `  ${css(k)}: ${v === 999 ? '999px' : px(v)};\n`;
  out += `\n  /* Famílias */\n`;
  out += `  --font-family-display: "Source Serif 4 Variable", "Source Serif 4", Georgia, serif;\n  --font-family-body: "Libre Franklin", system-ui, sans-serif;\n  --font-family-mono: "IBM Plex Mono", ui-monospace, monospace;\n`;
  out += `\n  /* Tamanhos por breakpoint (nomes iguais ao code syntax do Figma) */\n`;
  for (const [k, v] of Object.entries(T))
    if (k.startsWith('font/size') || k.startsWith('font/line-height'))
      out += `  ${css(k)}: ${px(v)};\n`;
  out += `\n  /* Tamanhos responsivos: mobile por padrão */\n`;
  for (const n of responsive)
    out += `  --font-size-${n}: var(--font-size-mobile-${n});\n  --font-line-height-${n}: var(--font-line-height-mobile-${n});\n`;
  out += `\n  /* Layout por breakpoint */\n`;
  for (const [k, v] of Object.entries(LY)) out += `  ${css(k)}: ${px(v)};\n`;
  out += `  --layout-page-margin: var(--layout-mobile-page-margin);\n  --layout-section-padding: var(--layout-mobile-section-padding);\n  --layout-section-gap: var(--layout-mobile-section-gap);\n  --layout-column-gap: var(--layout-mobile-column-gap);\n  --layout-content-max: 75rem; /* 1200px */\n`;
  out += `\n  /* Movimento */\n`;
  for (const [k, v] of Object.entries(MOTION)) out += `  ${k}: ${v};\n`;
  out += `}\n\n/* Tablet (768–1023px): só a margem cresce; tipografia e layout continuam os do mobile */\n@media (min-width: 768px) {\n  :root { --layout-page-margin: 2.5rem; } /* 40px: recomendação, não desenhado no Figma */\n}\n\n/* Desktop (≥1024px) */\n@media (min-width: 1024px) {\n  :root {\n`;
  for (const n of responsive)
    out += `    --font-size-${n}: var(--font-size-desktop-${n});\n    --font-line-height-${n}: var(--font-line-height-desktop-${n});\n`;
  out += `    --layout-page-margin: var(--layout-desktop-page-margin);\n    --layout-section-padding: var(--layout-desktop-section-padding);\n    --layout-section-gap: var(--layout-desktop-section-gap);\n    --layout-column-gap: var(--layout-desktop-column-gap);\n  }\n}\n\n`;
  const dark = Object.entries(vars['Color/Dark'])
    .map(([k, v]) => `  ${css(k)}: ${ref(v)};`)
    .join('\n');
  out += `/* Tema escuro: escolha explícita do usuário */\n[data-theme="dark"] {\n${dark}\n  color-scheme: dark;\n}\n\n/* Tema escuro: preferência do sistema, quando o usuário não escolheu */\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n${dark.replace(/^/gm, '  ')}\n    color-scheme: dark;\n  }\n}\n\n`;
  // Estilos de texto como classes utilitárias
  const famOf = (f) => (f.startsWith('Source') ? 'display' : f.startsWith('IBM') ? 'mono' : 'body');
  const weightOf = (f) => (/Medium/.test(f) ? 500 : 400);
  const keyOf = (name) => {
    const base = name
      .replace(/^(Desktop|Mobile)\//, '')
      .toLowerCase()
      .replace(/[\s/]+/g, '-');
    const map = {
      'display-xl': 'display-xl',
      'display-l': 'display-l',
      'display-m': 'display-m',
      metric: 'metric',
      heading: 'heading',
      'body-l': 'body-l',
      'body-m': 'body-m',
      'body-s': 'body-s',
      'label-m': 'label',
      'label-s': 'caption',
      button: 'button',
      wordmark: 'wordmark',
    };
    return map[base];
  };
  const seen = new Set();
  out += `/* Estilos de texto (um por estilo do Figma; Desktop/Mobile viram um só, responsivo) */\n`;
  for (const s of textStyles) {
    const k = keyOf(s.name);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out += `.t-${k} { font-family: var(--font-family-${famOf(s.font)}); font-weight: ${weightOf(s.font)}; font-size: var(--font-size-${k}); line-height: var(--font-line-height-${k}); letter-spacing: ${parseFloat(s.ls) / 100}em;${s.case === 'UPPER' ? ' text-transform: uppercase;' : ''} }\n`;
  }
  const dtcg = {
    primitive: {},
    color: { light: {}, dark: {} },
    space: {},
    radius: {},
    font: { family: {}, size: {}, lineHeight: {} },
    layout: {},
    motion: {},
  };
  const set = (obj, path, val) => {
    const parts = path.split('/');
    let o = obj;
    parts.slice(0, -1).forEach((p) => (o = o[p] ??= {}));
    o[parts.at(-1)] = val;
  };
  for (const [k, v] of Object.entries(vars.Primitives))
    set(dtcg.primitive, k, { $type: 'color', $value: v });
  for (const mode of ['Light', 'Dark'])
    for (const [k, v] of Object.entries(vars['Color/' + mode]))
      set(dtcg.color[mode.toLowerCase()], k.replace(/^color\//, ''), {
        $type: 'color',
        $value: v.replace('{', '{primitive.').replace('/', '.'),
      });
  for (const [k, v] of Object.entries(vars.Spacing))
    dtcg.space[k.split('/')[1]] = { $type: 'dimension', $value: `${v}px` };
  for (const [k, v] of Object.entries(vars.Radius))
    dtcg.radius[k.split('/')[1]] = { $type: 'dimension', $value: `${v}px` };
  for (const [k, v] of Object.entries(T)) {
    if (k.startsWith('font/family'))
      dtcg.font.family[k.split('/')[2]] = { $type: 'fontFamily', $value: v };
    else if (k.startsWith('font/size'))
      set(dtcg.font.size, k.replace('font/size/', ''), { $type: 'dimension', $value: `${v}px` });
    else
      set(dtcg.font.lineHeight, k.replace('font/line-height/', ''), {
        $type: 'dimension',
        $value: `${v}px`,
      });
  }
  for (const [k, v] of Object.entries(LY))
    set(dtcg.layout, k.replace('layout/', ''), { $type: 'dimension', $value: `${v}px` });
  for (const [k, v] of Object.entries(MOTION))
    dtcg.motion[k.slice(2)] = {
      $type: k.includes('ease') ? 'cubicBezier' : 'duration',
      $value: k.includes('ease') ? v.match(/[\d.]+/g).map(Number) : v,
    };
  return { css: out, dtcg: JSON.stringify(dtcg, null, 2) };
}

function main(argv) {
  const check = argv.includes('--check');
  const rootIdx = argv.indexOf('--root');
  const root =
    rootIdx >= 0
      ? resolve(argv[rootIdx + 1])
      : resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  const result = generate(JSON.parse(readFileSync(join(root, PATHS.source), 'utf8')));
  const targets = [
    [PATHS.css, result.css],
    [PATHS.dtcg, result.dtcg],
  ];
  if (!check) {
    for (const [file, content] of targets) writeFileSync(join(root, file), content);
    console.log(`tokens gerados: ${PATHS.css}, ${PATHS.dtcg}`);
    return 0;
  }
  const stale = targets.filter(([file, content]) => {
    try {
      return readFileSync(join(root, file), 'utf8') !== content;
    } catch {
      return true;
    }
  });
  if (stale.length === 0) return 0;
  console.error(
    `FAIL [tokens] ${stale.map(([f]) => f).join(', ')} diverge de ${PATHS.source}. ` +
      'Não edite à mão: rode scripts/tokens.sh e commite o resultado.',
  );
  return 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
