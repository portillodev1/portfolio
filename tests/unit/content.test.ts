import { describe, expect, it } from 'vitest';
import raw from '../../src/content/content.json';
import { parseContent } from '../../src/lib/content';

const clone = (): Record<string, any> => structuredClone(raw); // eslint-disable-line @typescript-eslint/no-explicit-any

describe('parseContent', () => {
  it('devolve o conteúdo com os mesmos valores do arquivo quando é válido (BOOT-05)', () => {
    expect(parseContent(clone())).toEqual(raw);
  });

  it('cita o caminho do campo obrigatório que falta (BOOT-06)', () => {
    const input = clone();
    delete input.hero.destaques[0].valor;
    expect(() => parseContent(input)).toThrow(/hero\.destaques\.0\.valor/);
  });

  it('cita o caminho do campo com tipo errado (BOOT-06)', () => {
    const input = clone();
    input.pessoa.email = 42;
    expect(() => parseContent(input)).toThrow(/pessoa\.email/);
  });

  // Toda folha do bloco ui é obrigatória (UI-09).
  const uiLeaves = [
    'pular',
    'nav_rotulo',
    'nav',
    'nav.0.label',
    'nav.0.href',
    'cv_curto',
    'cv_longo',
    'tema_escuro',
    'tema_claro',
    'menu_abrir',
    'menu_fechar',
    'nova_aba',
    'rodape',
    'rodape.github',
    'rodape.linkedin',
    'rodape.email',
  ];

  // Rótulos do dl das entregas (EXP-27).
  const entregaLeaves = ['entrega', 'entrega.problema', 'entrega.acao', 'entrega.resultado'];

  it.each(entregaLeaves)('cita o caminho ui.%s quando esse texto falta (EXP-27)', (leaf) => {
    const input = clone();
    const keys = leaf.split('.');
    const parent = keys.slice(0, -1).reduce((obj, key) => obj[key], input.ui);
    delete parent[keys.at(-1)!];
    expect(() => parseContent(input)).toThrow(new RegExp(`ui\\.${leaf.replaceAll('.', '\\.')}:`));
  });

  it('recusa rótulo de entrega vazio (EXP-27)', () => {
    const input = clone();
    input.ui.entrega.acao = '';
    expect(() => parseContent(input)).toThrow(/ui\.entrega\.acao/);
  });

  // Textos dos links do ProjectCard (PROJ-15).
  const projetoLeaves = ['projeto', 'projeto.github', 'projeto.demo'];

  it.each(projetoLeaves)('cita o caminho ui.%s quando esse texto falta (PROJ-15)', (leaf) => {
    const input = clone();
    const keys = leaf.split('.');
    const parent = keys.slice(0, -1).reduce((obj, key) => obj[key], input.ui);
    delete parent[keys.at(-1)!];
    expect(() => parseContent(input)).toThrow(new RegExp(`ui\\.${leaf.replaceAll('.', '\\.')}:`));
  });

  it('recusa texto de link de projeto vazio (PROJ-15)', () => {
    const input = clone();
    input.ui.projeto.demo = '';
    expect(() => parseContent(input)).toThrow(/ui\.projeto\.demo/);
  });

  it('falha sem ui.contato.email e cita o caminho (CONT-08)', () => {
    const input = clone();
    delete input.ui.contato.email;
    expect(() => parseContent(input)).toThrow(/ui\.contato\.email/);
  });

  it.each(uiLeaves)('cita o caminho ui.%s quando esse texto falta (UI-09)', (leaf) => {
    const input = clone();
    const keys = leaf.split('.');
    const parent = keys.slice(0, -1).reduce((obj, key) => obj[key], input.ui);
    delete parent[keys.at(-1)!];
    expect(() => parseContent(input)).toThrow(new RegExp(`ui\\.${leaf.replaceAll('.', '\\.')}:`));
  });

  it('guarda exatamente a microcopy aprovada pelo dono (spec F1, Assumptions)', () => {
    expect(parseContent(clone()).ui).toEqual({
      pular: 'Pular para o conteúdo',
      nav_rotulo: 'Principal',
      nav: [
        { label: 'Sobre', href: '#sobre' },
        { label: 'Experiência', href: '#experiencia' },
        { label: 'Projetos', href: '#projetos' },
        { label: 'Contato', href: '#contato' },
      ],
      cv_curto: 'Baixar CV',
      cv_longo: 'Baixar CV (PDF)',
      tema_escuro: 'Ativar modo escuro',
      tema_claro: 'Ativar modo claro',
      menu_abrir: 'Abrir menu',
      menu_fechar: 'Fechar menu',
      nova_aba: '(abre em nova aba)',
      rodape: { github: 'GitHub', linkedin: 'LinkedIn', email: 'E-mail' },
      entrega: { problema: 'Problema', acao: 'O que fiz', resultado: 'Resultado' },
      projeto: { github: 'Ver código no GitHub', demo: 'Ver demo' },
      contato: { email: 'Enviar e-mail' },
    });
  });

  // Todo objeto do schema é estrito: campo inventado em qualquer nível derruba o build.
  const objectPaths = [
    '',
    'pessoa',
    'hero',
    'hero.acoes.0',
    'hero.destaques.0',
    'sobre',
    'sobre.formacao.0',
    'experiencia',
    'experiencia.empresas.0',
    'experiencia.empresas.0.entregas.0',
    'projetos',
    'projetos.itens.0',
    'contato',
    'rodape',
    'ui',
    'ui.nav.0',
    'ui.rodape',
    'ui.entrega',
    'ui.projeto',
    'ui.contato',
  ];

  it.each(objectPaths)('recusa campo desconhecido em "%s" (BOOT-07)', (path) => {
    const input = clone();
    const target = path === '' ? input : path.split('.').reduce((obj, key) => obj[key], input);
    target.campo_inventado = 'x';
    const where = path === '' ? '\\(raiz\\)' : path.replaceAll('.', '\\.');
    expect(() => parseContent(input)).toThrow(new RegExp(`${where}: .*campo_inventado`));
  });

  it('recusa sobre.stack sem nenhum grupo e cita o caminho (SOBRE-07)', () => {
    const input = clone();
    input.sobre.stack = {};
    expect(() => parseContent(input)).toThrow(/sobre\.stack/);
  });

  it('aceita sobre.stack com um único grupo (SOBRE-07)', () => {
    const input = clone();
    input.sobre.stack = { 'Uso em produção': ['C#'] };
    expect(parseContent(input).sobre.stack).toEqual({ 'Uso em produção': ['C#'] });
  });
});
