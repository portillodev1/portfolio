// GERADO por build.mjs a partir de ../scripts. Não edite à mão.
function createAutoLayout(dir) {
  const f = figma.createFrame();
  f.layoutMode = dir || 'HORIZONTAL';
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.fills = [];
  f.clipsContent = false;
  return f;
}

async function step_h1() {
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

}

async function step_mobile() {
// use_figma — arquivo Portfólio (KyBDwK3IKj93CNhNzZnKrB)
// Monta a Home a partir dos componentes e variáveis da Fase 2.
// O desktop já foi gerado com BP = 'Desktop'. Rode com BP = 'Mobile' para o 390px.
const BP = 'Mobile'; const bp = BP.toLowerCase(); const D = BP==='Desktop';
for (const f of [{family:'Source Serif 4',style:'Regular'},{family:'Libre Franklin',style:'Regular'},{family:'Libre Franklin',style:'Medium'},{family:'IBM Plex Mono',style:'Regular'},{family:'IBM Plex Mono',style:'Medium'}]) await figma.loadFontAsync(f);
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const cname = Object.fromEntries(cols.map(c=>[c.id,c.name]));
const VV = {}; for (const v of await figma.variables.getLocalVariablesAsync()) VV[cname[v.variableCollectionId]+':'+v.name] = v;
const C = n => VV['Color/Light:'+n]; const N = n => VV['Spacing:'+n] || VV['Radius:'+n] || VV['Layout:'+n];
const paint = v => figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
const fill = (n,c) => { n.fills = c ? [paint(C(c))] : []; };
const gap = (n,s) => n.setBoundVariable('itemSpacing', N(s));
const padX = (n,s) => { n.setBoundVariable('paddingLeft',N(s)); n.setBoundVariable('paddingRight',N(s)); };
const padY = (n,s) => { n.setBoundVariable('paddingTop',N(s)); n.setBoundVariable('paddingBottom',N(s)); };
const styles = await figma.getLocalTextStylesAsync(); const TS = n => styles.find(s=>s.name===n);
async function txt(chars, style, color, name) { const t = figma.createText(); await t.setTextStyleIdAsync(TS(style).id); t.characters = chars; fill(t,color); t.name = name||'Text'; return t; }
function al(dir, name) { const f = createAutoLayout(dir); f.name = name; f.fills = []; return f; }
function put(parent, node, w) { parent.appendChild(node); if (w==='FILL') node.layoutSizingHorizontal='FILL'; return node; }
async function para(parent, chars, style, color, name, width) { const t = await txt(chars, style, color, name); parent.appendChild(t); t.textAutoResize='HEIGHT'; if (width) { t.resize(width, t.height); } else { t.layoutSizingHorizontal='FILL'; } return t; }
const setP = (inst, name, val) => { const k = Object.keys(inst.componentProperties).find(k=>k.split('#')[0]===name); if (!k) throw new Error('no prop '+name+' on '+inst.name); inst.setProperties({[k]:val}); };
const variant = async (setId, name) => (await figma.getNodeByIdAsync(setId)).children.find(c=>c.name===name);
const IDS = {BTN:'7:72', IB:'7:85', TAG:'7:94', MET:'7:113', PHOTO:'7:114', SH:'8:50', EE:'8:198', PC:'9:189', NAV:'9:272', FT:'9:321'};
const ICON = {arrow:'6:2', upright:'6:5', download:'6:8', github:'6:11', linkedin:'6:14', mail:'6:17', ext:'6:20', sun:'6:23', moon:'6:26', menu:'6:29', close:'6:32'};
async function button(style, label, icon) { const i = (await variant(IDS.BTN, `Style=${style}, State=Default`)).createInstance(); setP(i,'Label',label); if (icon) setP(i,'Icon',ICON[icon]); else setP(i,'Show icon',false); i.name='Button/'+label; return i; }
async function tag(type,label) { const i = (await variant(IDS.TAG,'Type='+type)).createInstance(); setP(i,'Label',label); i.name='Tag/'+label; return i; }
async function header(eyebrow, title, desc) { const i = (await variant(IDS.SH,'Breakpoint='+BP)).createInstance(); setP(i,'Eyebrow',eyebrow); setP(i,'Title',title); if (desc) setP(i,'Description',desc); else setP(i,'Show description',false); i.name='SectionHeader/'+title; return i; }

let page = figma.root.children.find(p=>p.name==='Home');
if (!page) { page = figma.createPage(); page.name='Home'; }
await figma.setCurrentPageAsync(page);
const existing = page.children.find(n=>n.name===`Home — ${BP} · Light`);
if (existing) return { skipped: true, id: existing.id };

const W = D ? 1440 : 390;
const wrap = createAutoLayout('VERTICAL'); wrap.name = `Home — ${BP} · Light`; wrap.resize(W, 100); wrap.primaryAxisSizingMode='AUTO'; wrap.counterAxisSizingMode='FIXED'; fill(wrap,'color/bg/page');
wrap.x = D ? 0 : 3360; wrap.y = 0;
const margin = `layout/${bp}/page-margin`, secPad = `layout/${bp}/section-padding`, secGap = `layout/${bp}/section-gap`;
function section(name) { const s = al('VERTICAL', name); put(wrap, s, 'FILL'); padX(s, margin); padY(s, secPad); gap(s, secGap); return s; }

const nav = (await variant(IDS.NAV, `Breakpoint=${BP}, Menu=Closed`)).createInstance(); put(wrap, nav, 'FILL'); nav.name='NavBar';

// Hero
const hero = al('VERTICAL','Hero'); put(wrap, hero, 'FILL'); padX(hero, margin); hero.setBoundVariable('paddingTop', N(D?'space/24':'space/10')); hero.setBoundVariable('paddingBottom', N(D?'space/20':'space/16')); gap(hero, D?'space/20':'space/10');
const top = al(D?'HORIZONTAL':'VERTICAL','Intro'); put(hero, top, 'FILL'); gap(top, D?'space/16':'space/8'); if (D) top.counterAxisAlignItems='MAX';
const left = al('VERTICAL','Copy'); put(top, left, 'FILL'); gap(left,'space/6');
if (!D) { const ph = (await figma.getNodeByIdAsync(IDS.PHOTO)).createInstance(); ph.resize(96,120); top.insertChild(0, ph); ph.name='Photo'; }
put(left, await tag('Availability','Disponível · remoto ou híbrido em SP'));
await para(left, D ? 'Gabriel Portillo,\ndesenvolvedor back-end .NET' : 'Gabriel Portillo, desenvolvedor back-end .NET', `${BP}/Display XL`, 'color/text/primary', 'H1');
await para(left, 'Pego processos manuais e transformo em sistemas que rodam sozinhos, com testes, monitoramento e documentação. Mais de 4 anos com C#, .NET e Azure, em times e clientes internacionais.', `${BP}/Body L`, 'color/text/secondary', 'Positioning', D?640:null);
const ctas = al(D?'HORIZONTAL':'VERTICAL','CTAs'); put(left, ctas, D?null:'FILL'); gap(ctas,'space/3');
put(ctas, await button('Primary','Ver experiência','arrow'), D?null:'FILL');
put(ctas, await button('Secondary','Baixar CV (PDF)','download'), D?null:'FILL');
if (D) { const ph = (await figma.getNodeByIdAsync(IDS.PHOTO)).createInstance(); top.appendChild(ph); ph.name='Photo'; }
const metrics = al(D?'HORIZONTAL':'VERTICAL','Highlights'); put(hero, metrics, 'FILL'); gap(metrics, D?'space/8':'space/6');
for (const [v,d,s] of [['+30%','na taxa de compras no primeiro mês','Blip'],['−90%','no tempo de leitura de dados','Bellosoft'],['+70%','na taxa de conclusão de tarefas por sprint','Motorola Solutions']]) {
  const m = (await variant(IDS.MET,'Breakpoint='+BP)).createInstance(); setP(m,'Value',v); setP(m,'Description',d); setP(m,'Source',s); m.name='Metric/'+s; put(metrics, m, 'FILL');
}

// Sobre
const about = section('Sobre'); about.strokes=[paint(C('color/border/default'))]; about.strokeTopWeight=1; about.strokeBottomWeight=0; about.strokeLeftWeight=0; about.strokeRightWeight=0;
put(about, await header('01 · Sobre','Sobre mim e stack'), 'FILL');
const ab = al(D?'HORIZONTAL':'VERTICAL','Content'); put(about, ab, 'FILL'); gap(ab, D?'space/16':'space/10');
const abL = al('VERTICAL','Bio'); put(ab, abL, D?null:'FILL'); if (D) { abL.layoutSizingHorizontal='FIXED'; abL.resize(560, abL.height); } gap(abL,'space/8');
await para(abL, 'Construo APIs, microsserviços e integrações em C# e Azure, e cuido do que vem depois do deploy: CI/CD, observabilidade e suporte em produção. Já entreguei para a Motorola Solutions, para a operação OnStar na América Latina e para clientes do Reino Unido e da Irlanda. Inglês avançado.', `${BP}/Body L`, 'color/text/primary', 'Bio');
const edu = al('VERTICAL','Formação'); put(abL, edu, 'FILL'); gap(edu,'space/3');
await para(edu, 'Formação', 'Label/M', 'color/text/secondary', 'Label');
for (const [a,b] of [['Engenharia de Computação · FACENS','Conclusão prevista em jun 2027'],['Técnico em Desenvolvimento de Sistemas · ETEC Fernando Prestes','2018 – 2020']]) { const r = al('VERTICAL','Course'); put(edu, r, 'FILL'); gap(r,'space/1'); await para(r, a, 'Body/M', 'color/text/primary', 'Course'); await para(r, b, 'Label/S', 'color/text/secondary', 'When'); }
const abR = al('VERTICAL','Stack'); put(ab, abR, 'FILL'); gap(abR,'space/10');
for (const [label, list] of [['Uso em produção',['C#','.NET','ASP.NET Core','APIs REST','GraphQL','Microsserviços','Dapper','SQL Server','PostgreSQL','MongoDB','Cosmos DB','Redis','Hangfire','Azure Service Bus','Logic Apps','Blob Storage','Azure DevOps','RabbitMQ','GitHub Actions','Grafana','Prometheus','xUnit','Moq']],['Também conheço',['Entity Framework Core','gRPC','Docker','Kubernetes','Google Cloud','Angular','React','Vue.js','Python','Java','Clean Architecture','DDD']]]) {
  const g = al('VERTICAL','Group/'+label); put(abR, g, 'FILL'); gap(g,'space/4');
  await para(g, label, 'Label/M', 'color/text/secondary', 'Label');
  const tw = al('HORIZONTAL','Tags'); put(g, tw, 'FILL'); tw.layoutWrap='WRAP'; gap(tw,'space/2'); tw.setBoundVariable('counterAxisSpacing', N('space/2'));
  for (const t of list) tw.appendChild(await tag('Stack', t));
}

// Experiência
const exp = section('Experiência');
put(exp, await header('02 · Experiência','Experiência e entregas','O que entreguei em cada empresa, do problema ao resultado.'), 'FILL');
const entries = al('VERTICAL','Entries'); put(exp, entries, 'FILL'); gap(entries, secGap);
const DATA = [
 { co:'Motorola Solutions', role:'Engenheiro de Software', period:'jan 2026 – out 2026 · Remoto', ctx:'Camada de integração entre clientes e produtos da Motorola Solutions, em .NET e Azure.', also:'Também: dashboards no Grafana e Prometheus que apontaram cerca de 10 pontos de melhoria; investigação de causa raiz de um incidente de webhook; CI/CD com GitHub Actions.',
   d:[ ['Index','01','Migrei um sistema híbrido para 100% cloud no Azure','A arquitetura híbrida dificultava integrar e escalar.','Projetei e desenvolvi a substituição com Logic Apps, Service Bus, Cosmos DB e Redis.','Serviços genéricos se integram ao sistema, que escala e tem manutenção mais simples.'],
       ['Index','02','Acabei com as interfaces personalizadas por cliente','Cada cliente mandava o payload num formato diferente.','Implementei em C# a validação e a conversão para um formato genérico.','Novos clientes entram sem interface própria.'],
       ['Metric','+70%','Levei IA para o ciclo de desenvolvimento do time',null,'Liderei o uso de IA generativa em testes, depuração e documentação.','+70% na taxa de conclusão de tarefas por sprint.'] ] },
 { co:'Blip', role:'Chatbot Developer Pleno', period:'fev 2025 – jan 2026 · Remoto', ctx:'Back-end e chatbots para a operação OnStar na América Latina.', also:'Também: APIs em C# com PostgreSQL e MongoDB; Hangfire; CI/CD no Azure; scripts JavaScript no Blip Builder para tratar o retorno das APIs e validar mensagens; campanhas de notificação ativa.',
   d:[ ['Metric','+30%','Automatizei a venda de planos OnStar pelo WhatsApp','A contratação dependia de atendentes.','Liderei o fluxo de pagamento completo integrado à Nuvei, com o status de cada transação rastreado.','Jornada 100% automática em toda a América Latina e +30% na taxa de compras no primeiro mês.'],
       ['Index','02','Acabei com as compras em duplicidade','O gateway nem sempre devolvia o resultado, e o cliente comprava de novo.','PostgreSQL como fonte da verdade e Redis com TTL de 1 minuto. Quando a chave expira, um worker consulta o gateway, atualiza o banco e avisa o cliente.','O bug acabou, com custo baixo: menos de 15% dos clientes deixavam o link expirar.'] ] },
 { co:'Bellosoft', role:'Desenvolvedor .NET Júnior', period:'jul 2023 – jan 2025 · Remoto (Watford, Reino Unido)', ctx:'Back-end de e-commerce, call center e sites para clientes do Reino Unido e da Irlanda.', also:'Também: APIs GraphQL entre Vue.js e C#; plataforma interna de compras de mercado com RabbitMQ; site em Umbraco para a Greyhound Racing Ireland.',
   d:[ ['Metric','−90%','Cortei mais de 90% do tempo de leitura de dados','O software de call center Sentel CA3 fazia queries de alto volume.','Otimizei as queries no MongoDB, além de persistência em SQL Server, correções e testes unitários.','Mais de 90% de redução no tempo de leitura e um sistema mais estável.'],
       ['Index','02','Módulos de e-commerce B2C da Jeld-Wen',null,'Carrinho, orçamentos, descontos e listagem de produtos com ASP.NET, Razor e EpiServer.','Módulos críticos para a expansão das vendas digitais.'] ] },
 { co:'BDS DataSolution', role:'Estagiário em Desenvolvimento de Sistemas', period:'fev 2022 – jul 2023 · Sorocaba, SP', ctx:null, also:'Também: testes de unidade e de integração; testes automatizados no Postman.',
   d:[ ['Index','01','Monolito para microsserviços (SmartApi)','O SmartApi era um sistema monolítico.','Desenvolvi APIs REST em ASP.NET Core com Dapper e SQL Server na migração.','Apoio à migração para uma arquitetura de microsserviços.'],
       ['Index','02','Carga de dados financeiros (Funds Portfolio)','Arquivos com grandes volumes de dados financeiros.','Processamento com Python e Azure Blob Storage.','Grandes volumes carregados com Bulk Insert e processamento em lote no SQL Server.'] ] },
];
const eeVar = await variant(IDS.EE, 'Breakpoint='+BP);
const diSet = await figma.getNodeByIdAsync('8:103');
for (const e of DATA) {
  const i = eeVar.createInstance(); put(entries, i, 'FILL'); i.name = 'ExperienceEntry/'+e.co;
  setP(i,'Company',e.co); setP(i,'Role',e.role); setP(i,'Period',e.period); setP(i,'Also',e.also); setP(i,'Show delivery 3', e.d.length===3);
  if (e.ctx) setP(i,'Context',e.ctx); else i.findOne(n=>n.name==='Context').visible=false;
  e.d.forEach((d,ix) => {
    const di = i.findOne(n=>n.name==='Delivery '+(ix+1));
    di.swapComponent(diSet.children.find(c=>c.name===`Breakpoint=${BP}, Kind=${d[0]}`));
    setP(di,'Metric',d[1]); setP(di,'Title',d[2]); setP(di,'Show problem', !!d[3]); if (d[3]) setP(di,'Problem',d[3]); setP(di,'Action',d[4]); setP(di,'Result',d[5]);
  });
}

// Projetos
const proj = section('Projetos');
put(proj, await header('03 · Projetos','Projetos','O que construo fora do trabalho, com o código aberto no GitHub.'), 'FILL');
const grid = al('HORIZONTAL','Grid'); put(proj, grid, 'FILL'); grid.layoutWrap='WRAP'; gap(grid,'space/6'); grid.setBoundVariable('counterAxisSpacing', N('space/6'));
const card = (await variant(IDS.PC,'State=Default')).createInstance(); grid.appendChild(card); card.name='ProjectCard/payments'; if (!D) card.layoutSizingHorizontal='FILL';

// Contato
const contact = section('Contato');
put(contact, await header('04 · Contato','Contato','Procuro vagas de desenvolvedor back-end .NET pleno, remoto ou híbrido em São Paulo. Me escreva por e-mail ou pelo LinkedIn.'), 'FILL');
await para(contact, 'gabriel.portillo0706@gmail.com', D?'Desktop/Display M':'Mobile/Heading', 'color/text/primary', 'Email');
const cl = al(D?'HORIZONTAL':'VERTICAL','Actions'); put(contact, cl, D?null:'FILL'); gap(cl, D?'space/6':'space/2'); cl.counterAxisAlignItems = D?'CENTER':'MIN';
put(cl, await button('Primary','Enviar e-mail','mail'), D?null:'FILL');
put(cl, await button('Ghost','LinkedIn','upright'));
put(cl, await button('Ghost','GitHub','upright'));

const ft = (await variant(IDS.FT,'Breakpoint='+BP)).createInstance(); put(wrap, ft, 'FILL'); ft.name='Footer';
return { wrapperId: wrap.id, size: [wrap.width, wrap.height], sections: wrap.children.map(c=>c.name+':'+Math.round(c.height)) };

}

async function step_dark() {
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

}

async function step_notes() {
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
function note(name, x, y) { const f = createAutoLayout('VERTICAL'); f.name = name; f.resize(560, 100); f.counterAxisSizingMode='FIXED'; f.primaryAxisSizingMode='AUTO'; f.x = x; f.y = y; f.fills=[paint(C('color/bg/surface'))]; f.strokes=[paint(C('color/border/default'))]; f.strokeWeight=1;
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
  const r = createAutoLayout('VERTICAL'); r.name = 'Row/'+t; r.fills=[]; m.appendChild(r); r.layoutSizingHorizontal='FILL'; r.setBoundVariable('itemSpacing', N('space/1'));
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

}

async function step_fix() {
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

}

async function step_debug() {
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

}

async function step_audit() {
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

}

async function step_phase4() {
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

}

async function step_tokens() {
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

}

const STEPS = [["h1","Corrigir o H1 do desktop"],["mobile","Montar a Home mobile (390)"],["dark","Gerar as telas Dark"],["notes","Criar as notas de microinterações"],["fix","Corrigir cores dos ícones e posição das notas"],["debug","Diagnóstico do tema escuro"],["audit","Auditoria de acessibilidade"],["phase4","Correções da Fase 4"],["tokens","Exportar tokens"]];
const IN_ALL = ["h1","mobile","dark","notes","fix"];
const RUNNERS = { h1: step_h1, mobile: step_mobile, dark: step_dark, notes: step_notes, fix: step_fix, debug: step_debug, audit: step_audit, phase4: step_phase4, tokens: step_tokens };

function show(log) {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  figma.showUI('<style>body{font:12px/1.5 ui-monospace,Menlo,monospace;margin:12px;color:#14201F}pre{white-space:pre-wrap;word-break:break-word}button{font:inherit;padding:6px 10px;margin-right:6px}</style>' +
    '<button id="c">Copiar relatório</button><button id="x">Fechar</button><pre id="p">' + esc(log) + '</pre>' +
    '<script>document.getElementById("c").onclick=()=>{const r=document.createRange();r.selectNodeContents(document.getElementById("p"));const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand("copy");};' +
    'document.getElementById("x").onclick=()=>parent.postMessage({pluginMessage:"close"},"*");<\/script>', { width: 460, height: 420 });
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
      lines.push('OK  ' + label + '\n    ' + JSON.stringify(r));
    } catch (e) {
      lines.push('ERRO  ' + label + '\n    ' + (e && e.stack ? e.stack : e));
      lines.push('Parei aqui. Mande este relatório para o Claude.');
      break;
    }
  }
  const page = figma.root.children.find(p => p.name === 'Home');
  if (page) { await figma.setCurrentPageAsync(page); figma.viewport.scrollAndZoomIntoView(page.children); }
  show(lines.join('\n\n'));
})();
