// Diagnóstico: de qual coleção vêm as variáveis de cor dentro das instâncias nas telas Dark.
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const cname = Object.fromEntries(cols.map(c=>[c.id,c.name]));
const page = figma.root.children.find(p=>p.name==='Home'); await figma.setCurrentPageAsync(page);
const d = page.children.find(n=>n.name==='Home — Mobile · Dark');
const btn = d.findOne(n=>n.name==='Button/Ver experiência');
const describe = async (n) => {
  const out = { name: n.name, type: n.type };
  for (const prop of ['fills','strokes']) {
    if (!(prop in n) || !Array.isArray(n[prop])) continue;
    out[prop] = [];
    for (const p of n[prop]) { const b = p.boundVariables && p.boundVariables.color; if (b) { const v = await figma.variables.getVariableByIdAsync(b.id); out[prop].push((v ? cname[v.variableCollectionId] + ':' + v.name : 'missing') + ' id=' + b.id); } else out[prop].push('raw'); }
  }
  return out;
};
const res = [await describe(btn)];
for (const c of btn.findAll(() => true)) res.push(await describe(c));
const toggle = d.findOne(n=>n.name==='Theme toggle');
res.push(await describe(toggle)); for (const c of toggle.findAll(() => true)) res.push(await describe(c));
return res;
