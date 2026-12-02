// Gera code.js a partir dos scripts em ../scripts (uma fonte só).
// Uso: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', 'scripts');
const steps = [
  ['h1', '01-fix-h1.js', 'Corrigir o H1 do desktop'],
  ['mobile', '02-build-home.js', 'Montar a Home mobile (390)'],
  ['dark', '03-make-dark.js', 'Gerar as telas Dark'],
  ['notes', '04-notes.js', 'Criar as notas de microinterações'],
  ['fix', '06-fix-icons.js', 'Corrigir cores dos ícones e posição das notas'],
  ['debug', '05-debug-dark.js', 'Diagnóstico do tema escuro'],
  ['audit', '07-audit.js', 'Auditoria de acessibilidade'],
  ['phase4', '08-phase4-fixes.js', 'Correções da Fase 4'],
  ['tokens', '09-export-tokens.js', 'Exportar tokens'],
];
const inAll = new Set(['h1', 'mobile', 'dark', 'notes', 'fix']);

// figma.createAutoLayout só existe no ambiente do MCP; no plugin usamos um equivalente local.
const body = f => readFileSync(join(src, f), 'utf8').replace(/figma\.createAutoLayout\(/g, 'createAutoLayout(');

let out = `// GERADO por build.mjs a partir de ../scripts. Não edite à mão.
function createAutoLayout(dir) {
  const f = figma.createFrame();
  f.layoutMode = dir || 'HORIZONTAL';
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.fills = [];
  f.clipsContent = false;
  return f;
}
`;
for (const [key, file] of steps) out += `\nasync function step_${key}() {\n${body(file)}\n}\n`;
out += `
const STEPS = ${JSON.stringify(steps.map(([k, , label]) => [k, label]))};
const IN_ALL = ${JSON.stringify([...inAll])};
const RUNNERS = { ${steps.map(([k]) => `${k}: step_${k}`).join(', ')} };

function show(log) {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  figma.showUI('<style>body{font:12px/1.5 ui-monospace,Menlo,monospace;margin:12px;color:#14201F}pre{white-space:pre-wrap;word-break:break-word}button{font:inherit;padding:6px 10px;margin-right:6px}</style>' +
    '<button id="c">Copiar relatório</button><button id="x">Fechar</button><pre id="p">' + esc(log) + '</pre>' +
    '<script>document.getElementById("c").onclick=()=>{const r=document.createRange();r.selectNodeContents(document.getElementById("p"));const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand("copy");};' +
    'document.getElementById("x").onclick=()=>parent.postMessage({pluginMessage:"close"},"*");<\\/script>', { width: 460, height: 420 });
  figma.ui.onmessage = m => { if (m === 'close') figma.closePlugin(); };
}

(async () => {
  const cmd = figma.command || 'all';
  const todo = cmd === 'all' ? STEPS.filter(([k]) => IN_ALL.includes(k)) : STEPS.filter(([k]) => k === cmd);
  const lines = [];
  await figma.loadAllPagesAsync();
  for (const [k, label] of todo) {
    try {
      const r = await RUNNERS[k]();
      lines.push('OK  ' + label + '\\n    ' + JSON.stringify(r));
    } catch (e) {
      lines.push('ERRO  ' + label + '\\n    ' + (e && e.stack ? e.stack : e));
      lines.push('Parei aqui. Mande este relatório para o Claude.');
      break;
    }
  }
  const page = figma.root.children.find(p => p.name === 'Home');
  if (page) { await figma.setCurrentPageAsync(page); figma.viewport.scrollAndZoomIntoView(page.children); }
  show(lines.join('\\n\\n'));
})();
`;
writeFileSync(join(here, 'code.js'), out);
console.log('code.js gerado com', steps.length, 'passos');
