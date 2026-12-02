// use_figma — arquivo Portfólio (KyBDwK3IKj93CNhNzZnKrB)
// Cria as notas de microinterações e de tema ao lado das telas (página Home, à esquerda do desktop).
for (const f of [{family:'Source Serif 4',style:'Regular'},{family:'Libre Franklin',style:'Regular'},{family:'Libre Franklin',style:'Medium'},{family:'IBM Plex Mono',style:'Regular'},{family:'IBM Plex Mono',style:'Medium'}]) await figma.loadFontAsync(f);
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const cname = Object.fromEntries(cols.map(c=>[c.id,c.name]));
const VV = {}; for (const v of await figma.variables.getLocalVariablesAsync()) VV[cname[v.variableCollectionId]+':'+v.name] = v;
const C = n => VV['Color/Light:'+n]; const N = n => VV['Spacing:'+n];
const paint = v => figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const styles = await figma.getLocalTextStylesAsync(); const TS = n => styles.find(s=>s.name===n);
async function para(parent, chars, style, color, name) { const t = figma.createText(); await t.setTextStyleIdAsync(TS(style).id); t.characters = chars; t.fills=[paint(C(color))]; t.name=name||'Text'; parent.appendChild(t); t.textAutoResize='HEIGHT'; t.layoutSizingHorizontal='FILL'; return t; }
function note(name, x, y) { const f = figma.createAutoLayout('VERTICAL'); f.name = name; f.resize(560, 100); f.counterAxisSizingMode='FIXED'; f.primaryAxisSizingMode='AUTO'; f.x = x; f.y = y; f.fills=[paint(C('color/bg/surface'))]; f.strokes=[paint(C('color/border/default'))]; f.strokeWeight=1;
  for (const p of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) f.setBoundVariable(p, N('space/8')); f.setBoundVariable('itemSpacing', N('space/6')); return f; }
const page = figma.root.children.find(p=>p.name==='Home'); await figma.setCurrentPageAsync(page);
if (page.children.find(n=>n.name==='Notas · Microinterações')) return { skipped: true };

const m = note('Notas · Microinterações', -680, 0);
await para(m, 'Microinterações', 'Desktop/Display M', 'color/text/primary', 'Title');
await para(m, 'Curvas: --ease-out cubic-bezier(0.23, 1, 0.32, 1) · --ease-in-out cubic-bezier(0.77, 0, 0.175, 1) · --ease-drawer cubic-bezier(0.32, 0.72, 0, 1). Só transform e opacity animam. Hover só em @media (hover: hover) and (pointer: fine).', 'Body/S', 'color/text/secondary', 'Tokens');
const rows = [
 ['Botão · hover', '200ms · ease', 'Muda só a cor de fundo, da borda e do texto (variante Hover).'],
 ['Botão · press', '160ms · --ease-out', 'transform: scale(0.97) no :active. Vale para Button, IconButton e o card.'],
 ['Foco por teclado', 'instantâneo', 'Anel de 2px com 2px de offset em :focus-visible (variante Focus). Nunca animado.'],
 ['Ghost e NavLink · hover', 'entra 200ms · sai 150ms · --ease-out', 'Sublinhado com scaleX de 0 a 1 a partir da esquerda (transform-origin: left).'],
 ['NavLink ativo', '250ms · --ease-in-out', 'O sublinhado de 2px passa para o link da seção visível no scroll.'],
 ['ProjectCard · hover', '200ms · --ease-out', 'translateY(-2px), borda e nome na cor de destaque, seta com translate(2px, -2px). Press: translateY(0) e scale(0.99) em 120ms.'],
 ['Hero · carregamento', '400ms · --ease-out · uma vez', 'opacity 0 → 1 e translateY(8px → 0) em cascata: selo 0ms, H1 40ms, texto 90ms, botões 130ms, métricas 180ms.'],
 ['Entrada das seções', '300ms · --ease-out · uma vez', 'Só o rótulo e o título do SectionHeader, ao entrar na tela (IntersectionObserver, once, margem -15%). Entregas, cards e tags não animam: nenhum conteúdo fica escondido esperando o scroll.'],
 ['Troca de tema', '200ms · --ease-out', 'O ícone sol/lua troca com opacity, rotate(-45° → 0) e scale(0.9 → 1). As cores do site mudam sem transição.'],
 ['Menu mobile · abrir', '240ms · --ease-drawer', 'Painel com opacity e translateY(-8px → 0); links em cascata de 40ms.'],
 ['Menu mobile · fechar', '180ms · --ease-out', 'Sai mais rápido do que entra. Ícone menu/fechar em crossfade de 150ms com blur(2px).'],
 ['Métricas', 'sem animação', 'Nada de contagem animada: o número precisa ser lido no primeiro segundo.'],
 ['prefers-reduced-motion', '150ms · ease', 'Remove todo transform. Mantém só opacidade e cor.'],
];
for (const [t, timing, d] of rows) {
  const r = figma.createAutoLayout('VERTICAL'); r.name = 'Row/'+t; r.fills=[]; m.appendChild(r); r.layoutSizingHorizontal='FILL'; r.setBoundVariable('itemSpacing', N('space/1'));
  r.strokes=[paint(C('color/border/default'))]; r.strokeTopWeight=1; r.strokeBottomWeight=0; r.strokeLeftWeight=0; r.strokeRightWeight=0; r.setBoundVariable('paddingTop', N('space/4'));
  await para(r, t, 'Button', 'color/text/primary', 'Element');
  await para(r, timing, 'Label/S', 'color/text/accent', 'Timing');
  await para(r, d, 'Body/S', 'color/text/secondary', 'Detail');
}

const t = note('Notas · Tema claro e escuro', -680, m.height + 80);
await para(t, 'Tema claro e escuro', 'Desktop/Display M', 'color/text/primary', 'Title');
await para(t, 'O plano Starter do Figma aceita só 1 modo por coleção. Por isso existem duas coleções com os mesmos nomes de token: Color/Light e Color/Dark. As telas Dark são cópias das Light com cada variável trocada pela de mesmo nome.', 'Body/S', 'color/text/secondary', 'Why');
await para(t, 'No código, os dois temas usam o mesmo nome de variável CSS (var(--color-bg-page) etc.), com os valores trocados em [data-theme="dark"]. O tema inicial segue prefers-color-scheme, e a escolha do usuário fica salva em localStorage.', 'Body/S', 'color/text/secondary', 'Code');
return { notes: [m.id, t.id] };
