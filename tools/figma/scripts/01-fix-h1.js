// use_figma — arquivo Portfólio (KyBDwK3IKj93CNhNzZnKrB)
// Corrige a quebra do H1 no desktop: Display XL 64/68 e quebra de linha controlada,
// para ".NET" não ficar sozinho na terceira linha.
await figma.loadFontAsync({family:'Source Serif 4',style:'Regular'});
const vars = await figma.variables.getLocalVariablesAsync('FLOAT');
const s = vars.find(v=>v.name==='font/size/desktop/display-xl'), l = vars.find(v=>v.name==='font/line-height/desktop/display-xl');
s.setValueForMode(Object.keys(s.valuesByMode)[0], 64); l.setValueForMode(Object.keys(l.valuesByMode)[0], 68);
const page = figma.root.children.find(p=>p.name==='Home'); await figma.setCurrentPageAsync(page);
const wrap = page.children.find(n=>n.name==='Home — Desktop · Light');
const h1 = wrap.findOne(n=>n.name==='H1');
h1.characters = 'Gabriel Portillo,\ndesenvolvedor back-end .NET';
h1.layoutSizingHorizontal = 'FILL';
return { h1: [h1.width, h1.height], mutated: [h1.id, s.id, l.id] };
