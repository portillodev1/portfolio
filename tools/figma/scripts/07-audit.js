// Auditoria (só leitura) das 4 telas: contraste de todo texto contra o fundo real,
// áreas de toque e espaçamento entre alvos no mobile.
const resolveVar = async (id, depth = 0) => {
  const v = await figma.variables.getVariableByIdAsync(id);
  if (!v || depth > 5) return null;
  const val = v.valuesByMode[Object.keys(v.valuesByMode)[0]];
  if (val && val.type === 'VARIABLE_ALIAS') return resolveVar(val.id, depth + 1);
  return val;
};
const solidOf = async (node) => {
  if (!('fills' in node) || !Array.isArray(node.fills)) return null;
  const p = node.fills.find(f => f.type === 'SOLID' && f.visible !== false && (f.opacity === undefined || f.opacity > 0.99));
  if (!p) return null;
  if (p.boundVariables && p.boundVariables.color) return await resolveVar(p.boundVariables.color.id);
  return p.color;
};
const lum = c => { const f = v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const page = figma.root.children.find(p => p.name === 'Home'); await figma.setCurrentPageAsync(page);
const frames = page.children.filter(n => n.name.startsWith('Home — '));
const report = { contrastFails: [], minRatioByFrame: {}, pairs: {}, touch: [], spacing: [] };
for (const fr of frames) {
  let min = 99;
  for (const t of fr.findAllWithCriteria({ types: ['TEXT'] })) {
    if (!t.visible) continue;
    let hidden = false; for (let a = t.parent; a && a !== fr; a = a.parent) if (a.visible === false) hidden = true;
    if (hidden) continue;
    const fg = await solidOf(t); if (!fg) continue;
    let bg = null; for (let a = t.parent; a && !bg; a = a.parent) { if (a.type === 'PAGE') break; bg = await solidOf(a); }
    if (!bg) continue;
    const r = ratio(fg, bg); min = Math.min(min, r);
    const size = typeof t.fontSize === 'number' ? t.fontSize : 0;
    const large = size >= 24 || (size >= 18.66 && /Bold|Semi/.test(t.fontName && t.fontName.style));
    const key = hex(fg) + ' on ' + hex(bg);
    if (!report.pairs[key]) report.pairs[key] = Math.round(r * 100) / 100;
    if (r < (large ? 3 : 4.5)) report.contrastFails.push({ frame: fr.name, text: t.characters.slice(0, 40), size, ratio: Math.round(r * 100) / 100, pair: key });
  }
  report.minRatioByFrame[fr.name] = Math.round(min * 100) / 100;
  if (!/Mobile/.test(fr.name)) continue;
  for (const inst of fr.findAllWithCriteria({ types: ['INSTANCE'] })) {
    let hidden = false; for (let a = inst; a && a !== fr; a = a.parent) if (a.visible === false) hidden = true;
    if (hidden) continue;
    const main = await inst.getMainComponentAsync();
    const set = main && main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent.name : '';
    if (!['Button', 'IconButton', 'NavLink'].includes(set)) continue;
    if (inst.height < 44 || inst.width < 44) report.touch.push({ frame: fr.name, name: inst.name, w: Math.round(inst.width), h: Math.round(inst.height) });
    const p = inst.parent;
    if (p && p.layoutMode && p.layoutMode !== 'NONE' && p.children.filter(c => c.visible).length > 1 && p.itemSpacing < 8) report.spacing.push({ frame: fr.name, parent: p.name, gap: p.itemSpacing, item: inst.name });
  }
}
return report;
