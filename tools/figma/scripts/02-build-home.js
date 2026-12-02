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
function al(dir, name) { const f = figma.createAutoLayout(dir); f.name = name; f.fills = []; return f; }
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
const wrap = figma.createAutoLayout('VERTICAL'); wrap.name = `Home — ${BP} · Light`; wrap.resize(W, 100); wrap.primaryAxisSizingMode='AUTO'; wrap.counterAxisSizingMode='FIXED'; fill(wrap,'color/bg/page');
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
