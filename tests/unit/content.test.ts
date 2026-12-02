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

  it('cita o caminho ui.<chave> quando falta um texto do bloco ui (UI-09)', () => {
    const input = clone();
    delete input.ui.menu_abrir;
    expect(() => parseContent(input)).toThrow(/ui\.menu_abrir/);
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
  ];

  it.each(objectPaths)('recusa campo desconhecido em "%s" (BOOT-07)', (path) => {
    const input = clone();
    const target = path === '' ? input : path.split('.').reduce((obj, key) => obj[key], input);
    target.campo_inventado = 'x';
    const where = path === '' ? '\\(raiz\\)' : path.replaceAll('.', '\\.');
    expect(() => parseContent(input)).toThrow(new RegExp(`${where}: .*campo_inventado`));
  });
});
