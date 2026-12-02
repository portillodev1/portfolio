// use_figma — arquivo Portfólio (KyBDwK3IKj93CNhNzZnKrB)
// Gera as telas Dark clonando as Light e trocando cada variável de Color/Light
// pela de mesmo nome em Color/Dark (o plano Starter só permite 1 modo por coleção).
for (const f of [{family:'Source Serif 4',style:'Regular'},{family:'Libre Franklin',style:'Regular'},{family:'Libre Franklin',style:'Medium'},{family:'IBM Plex Mono',style:'Regular'},{family:'IBM Plex Mono',style:'Medium'}]) await figma.loadFontAsync(f);
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const lightC = cols.find(c=>c.name==='Color/Light'), darkC = cols.find(c=>c.name==='Color/Dark');
const all = await figma.variables.getLocalVariablesAsync('COLOR');
const darkByName = Object.fromEntries(all.filter(v=>v.variableCollectionId===darkC.id).map(v=>[v.name,v]));
const map = {}; for (const v of all.filter(v=>v.variableCollectionId===lightC.id)) map[v.id] = darkByName[v.name];
const page = figma.root.children.find(p=>p.name==='Home'); await figma.setCurrentPageAsync(page);
function rebind(node) {
  let n = 0;
  for (const prop of ['fills','strokes']) {
    if (!(prop in node) || node[prop] === figma.mixed || !Array.isArray(node[prop])) continue;
    let changed = false;
    const next = node[prop].map(p => { const b = p.boundVariables && p.boundVariables.color; if (b && map[b.id]) { changed = true; return figma.variables.setBoundVariableForPaint(p,'color',map[b.id]); } return p; });
    if (changed) { node[prop] = next; n++; }
  }
  return n;
}
const out = {};
for (const [name, x] of [['Desktop', 1600], ['Mobile', 3830]]) {
  const src = page.children.find(n=>n.name===`Home — ${name} · Light`);
  if (!src) { out[name] = 'missing light frame'; continue; }
  if (page.children.find(n=>n.name===`Home — ${name} · Dark`)) { out[name] = 'skipped'; continue; }
  const d = src.clone(); d.name = `Home — ${name} · Dark`; d.x = x; d.y = src.y;
  let count = rebind(d); for (const node of d.findAll(() => true)) count += rebind(node);
  // No tema escuro o botão de tema mostra o sol (ação: voltar para o claro)
  const nav = d.findOne(n=>n.name==='NavBar');
  const toggle = nav && nav.findOne(n=>n.name==='Theme toggle');
  if (toggle) { const k = Object.keys(toggle.componentProperties).find(k=>k.startsWith('Icon')); toggle.setProperties({[k]:'6:23'}); }
  out[name] = { id: d.id, rebound: count };
}
return out;
