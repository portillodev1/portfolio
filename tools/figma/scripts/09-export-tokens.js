// Exporta as variáveis e os estilos de texto como estão no arquivo, para conferir o handoff.
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const vars = {};
for (const c of cols) {
  vars[c.name] = {};
  for (const id of c.variableIds) {
    const v = await figma.variables.getVariableByIdAsync(id);
    let val = v.valuesByMode[c.modes[0].modeId];
    if (val && val.type === 'VARIABLE_ALIAS') { const a = await figma.variables.getVariableByIdAsync(val.id); val = '{' + a.name + '}'; }
    else if (v.resolvedType === 'COLOR') val = hex(val);
    vars[c.name][v.name] = val;
  }
}
const textStyles = (await figma.getLocalTextStylesAsync()).map(s => ({ name: s.name, font: s.fontName.family + ' ' + s.fontName.style, size: s.fontSize, lh: s.lineHeight.unit === 'PIXELS' ? s.lineHeight.value : s.lineHeight.unit, ls: s.letterSpacing.value + (s.letterSpacing.unit === 'PERCENT' ? '%' : 'px'), case: s.textCase }));
return { vars, textStyles };
