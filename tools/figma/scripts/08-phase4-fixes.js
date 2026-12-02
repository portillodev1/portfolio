// Fase 4: correções da crítica de design e da auditoria de acessibilidade.
// 1. DeliveryItem Kind=Index: número de ordem em Label/M (mono, discreto). Só resultado com número fica grande.
// 2. Motorola: a entrega com número (+70%) passa para o topo.
// 3. NavBar mobile e Footer mobile: 8px entre alvos de toque vizinhos (antes, 4px).
// 4. Telas Dark: reaplica as variáveis de Color/Dark, já que trocar a variante restaura as cores do componente.
// 5. Nota de acessibilidade ao lado das telas.
for (const f of [{family:'Source Serif 4',style:'Regular'},{family:'Libre Franklin',style:'Regular'},{family:'Libre Franklin',style:'Medium'},{family:'IBM Plex Mono',style:'Regular'},{family:'IBM Plex Mono',style:'Medium'}]) await figma.loadFontAsync(f);
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const cname = Object.fromEntries(cols.map(c=>[c.id,c.name]));
const all = await figma.variables.getLocalVariablesAsync();
const VV = {}; for (const v of all) VV[cname[v.variableCollectionId]+':'+v.name] = v;
const styles = await figma.getLocalTextStylesAsync(); const TS = n => styles.find(s=>s.name===n);
const out = {};

// 1. Index mais discreto
const comps = figma.root.children.find(p=>p.name==='Components');
await comps.loadAsync();
const diSet = comps.findOne(n=>n.type==='COMPONENT_SET' && n.name==='DeliveryItem');
let restyled = 0;
for (const v of diSet.children) if (/Kind=Index/.test(v.name)) { const m = v.findOne(n=>n.name==='Metric'); await m.setTextStyleIdAsync(TS('Label/M').id); restyled++; }
out.indexRestyled = restyled;

// 3. Espaçamento entre alvos no mobile
const sp8 = VV['Spacing:space/2'];
const nav = comps.findOne(n=>n.type==='COMPONENT_SET' && n.name==='NavBar');
for (const v of nav.children) if (/Mobile/.test(v.name)) v.findOne(n=>n.name==='Actions').setBoundVariable('itemSpacing', sp8);
const ft = comps.findOne(n=>n.type==='COMPONENT_SET' && n.name==='Footer');
for (const v of ft.children) if (/Mobile/.test(v.name)) v.findOne(n=>n.name==='Links').setBoundVariable('itemSpacing', sp8);
out.spacing = 'NavBar mobile Actions e Footer mobile Links = space/2 (8px)';

// 2. Motorola com o resultado numérico primeiro
const setP = (inst, name, val) => { const k = Object.keys(inst.componentProperties).find(k=>k.split('#')[0]===name); inst.setProperties({[k]:val}); };
const D = [
  ['Metric','+70%','Levei IA para o ciclo de desenvolvimento do time',null,'Liderei o uso de IA generativa em testes, depuração e documentação.','+70% na taxa de conclusão de tarefas por sprint.'],
  ['Index','02','Migrei um sistema híbrido para 100% cloud no Azure','A arquitetura híbrida dificultava integrar e escalar.','Projetei e desenvolvi a substituição com Logic Apps, Service Bus, Cosmos DB e Redis.','Serviços genéricos se integram ao sistema, que escala e tem manutenção mais simples.'],
  ['Index','03','Acabei com as interfaces personalizadas por cliente','Cada cliente mandava o payload num formato diferente.','Implementei em C# a validação e a conversão para um formato genérico.','Novos clientes entram sem interface própria.'],
];
const home = figma.root.children.find(p=>p.name==='Home'); await figma.setCurrentPageAsync(home);
const frames = home.children.filter(n=>n.name.startsWith('Home — '));
out.reordered = [];
for (const fr of frames) {
  const bp = /Mobile/.test(fr.name) ? 'Mobile' : 'Desktop';
  const e = fr.findOne(n=>n.name==='ExperienceEntry/Motorola Solutions');
  if (!e) continue;
  D.forEach((d, ix) => {
    const di = e.findOne(n=>n.name==='Delivery '+(ix+1));
    di.swapComponent(diSet.children.find(c=>c.name===`Breakpoint=${bp}, Kind=${d[0]}`));
    setP(di,'Metric',d[1]); setP(di,'Title',d[2]); setP(di,'Show problem', !!d[3]); if (d[3]) setP(di,'Problem',d[3]); setP(di,'Action',d[4]); setP(di,'Result',d[5]);
  });
  out.reordered.push(fr.name);
}

// 4. Reaplica o tema escuro
const lightC = cols.find(c=>c.name==='Color/Light'), darkC = cols.find(c=>c.name==='Color/Dark');
const darkByName = Object.fromEntries(all.filter(v=>v.variableCollectionId===darkC.id).map(v=>[v.name,v]));
const map = {}; for (const v of all.filter(v=>v.variableCollectionId===lightC.id)) map[v.id] = darkByName[v.name];
function rebind(node) { let n = 0; for (const prop of ['fills','strokes']) { if (!(prop in node) || !Array.isArray(node[prop])) continue; let ch = false; const next = node[prop].map(p => { const b = p.boundVariables && p.boundVariables.color; if (b && map[b.id]) { ch = true; return figma.variables.setBoundVariableForPaint(p,'color',map[b.id]); } return p; }); if (ch) { node[prop] = next; n++; } } return n; }
out.darkRebound = {};
for (const fr of frames.filter(f=>/Dark/.test(f.name))) { let c = rebind(fr); for (const n of fr.findAll(()=>true)) c += rebind(n); out.darkRebound[fr.name] = c; }

// 5. Nota de acessibilidade
if (!home.children.find(n=>n.name==='Notas · Acessibilidade')) {
  const C = n => VV['Color/Light:'+n]; const N = n => VV['Spacing:'+n];
  const paint = v => figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
  const tema = home.children.find(n=>n.name==='Notas · Tema claro e escuro');
  const f = figma.createFrame(); f.name='Notas · Acessibilidade'; f.layoutMode='VERTICAL'; f.primaryAxisSizingMode='AUTO'; f.counterAxisSizingMode='FIXED'; f.resize(560, 100); f.primaryAxisSizingMode='AUTO';
  f.fills=[paint(C('color/bg/surface'))]; f.strokes=[paint(C('color/border/default'))]; f.strokeWeight=1;
  for (const p of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) f.setBoundVariable(p, N('space/8')); f.setBoundVariable('itemSpacing', N('space/4'));
  f.x = tema ? tema.x : -680; f.y = tema ? tema.y + tema.height + 80 : 4000;
  const para = async (chars, style, color) => { const t = figma.createText(); await t.setTextStyleIdAsync(TS(style).id); t.characters = chars; t.fills=[paint(C(color))]; f.appendChild(t); t.textAutoResize='HEIGHT'; t.layoutSizingHorizontal='FILL'; return t; };
  await para('Acessibilidade', 'Desktop/Display M', 'color/text/primary');
  const items = [
    ['Contraste (WCAG AA)', 'Todo texto passa de 4,5:1 nos dois temas. Menor valor: 6,07:1 no claro e 6,31:1 no escuro (texto secundário sobre superfície). Botão principal: 8,86:1 no claro e 8,88:1 no escuro. Anel de foco: 15:1.'],
    ['Áreas de toque', 'Todo alvo no mobile tem pelo menos 44x44px, e alvos vizinhos ficam a 8px ou mais um do outro.'],
    ['Títulos', 'h1: nome e cargo no hero. h2: título de cada seção. h3: nome da empresa. h4: título de cada entrega. Rótulos como "01 · Sobre" e "Problema" são texto, não título.'],
    ['Ordem de leitura', 'Segue a ordem das camadas: navegação, hero (selo, h1, texto, botões, destaques), Sobre, Experiência, Projetos, Contato, rodapé. No mobile a foto vem antes do h1 e usa alt="Gabriel Portillo dos Santos".'],
    ['Marcos e atalhos', 'header com nav, main e footer. O primeiro elemento focável é o link "Pular para o conteúdo".'],
    ['Nomes e estados', 'Botão de tema: aria-label "Ativar modo escuro" ou "Ativar modo claro", com aria-pressed. Botão de menu: aria-expanded e aria-controls. Links externos avisam "(abre em nova aba)" em texto só para leitor de tela. Ícones são decorativos (aria-hidden).'],
    ['Movimento', 'Com prefers-reduced-motion, nada se move: ficam só transições de opacidade e cor.'],
  ];
  for (const [t, d] of items) { await para(t, 'Button', 'color/text/primary'); await para(d, 'Body/S', 'color/text/secondary'); }
  out.note = f.id;
}
return out;
