// Corrige a cor dos ícones em instâncias de Button e IconButton.
// Trocar o ícone pela propriedade Icon descarta a cor que cada variante dava a ele,
// então a cor é reaplicada aqui conforme o estilo do botão e o tema da tela (Light ou Dark).
// Também reposiciona a nota de tema abaixo da nota de microinterações.
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const byName = {};
for (const v of await figma.variables.getLocalVariablesAsync('COLOR')) byName[cols.find(c=>c.id===v.variableCollectionId).name + ':' + v.name] = v;
const paint = v => figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const colorFor = (setName, variantName) => {
  if (setName === 'IconButton') return 'color/text/primary';
  const style = (variantName.match(/Style=(\w+)/) || [])[1];
  const state = (variantName.match(/State=(\w+)/) || [])[1];
  if (style === 'Primary') return 'color/text/on-accent';
  if (style === 'Secondary') return 'color/text/accent';
  if (style === 'Ghost') return (state === 'Hover' || state === 'Pressed') ? 'color/text/accent' : 'color/text/primary';
  return null;
};
// Na página atual: o tema vem do frame de nível mais alto ("· Dark" no nome)
function themeOf(node) { let n = node; while (n.parent && n.parent.type !== 'PAGE') n = n.parent; return /Dark/.test(n.name) ? 'Color/Dark' : 'Color/Light'; }
const fixed = { Components: 0, Home: 0 };
for (const pageName of ['Components', 'Home']) {
  const page = figma.root.children.find(p=>p.name===pageName);
  await page.loadAsync();
  const insts = page.findAllWithCriteria({ types: ['INSTANCE'] });
  for (const inst of insts) {
    const main = await inst.getMainComponentAsync();
    if (!main || !main.parent || main.parent.type !== 'COMPONENT_SET') continue;
    const setName = main.parent.name;
    if (setName !== 'Button' && setName !== 'IconButton') continue;
    const token = colorFor(setName, main.name);
    if (!token) continue;
    const v = byName[themeOf(inst) + ':' + token];
    const icon = inst.findOne(n => n.name === 'Icon' && n.type === 'INSTANCE');
    if (!icon) continue;
    for (const g of icon.findAll(n => n.type === 'VECTOR' || n.type === 'LINE')) { g.strokes = [paint(v)]; }
    fixed[pageName]++;
  }
}
const home = figma.root.children.find(p=>p.name==='Home');
const m = home.children.find(n=>n.name==='Notas · Microinterações');
const t = home.children.find(n=>n.name==='Notas · Tema claro e escuro');
if (m && t) { t.x = m.x; t.y = m.y + m.height + 80; }
return { fixedButtons: fixed, notes: m && t ? { microY: m.y, microH: m.height, temaY: t.y } : 'not found' };
