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

  it('recusa campo desconhecido (BOOT-07)', () => {
    const input = clone();
    input.experiencia.empresas[0].salario = 'confidencial';
    expect(() => parseContent(input)).toThrow(/experiencia\.empresas\.0.*salario/s);
  });
});
