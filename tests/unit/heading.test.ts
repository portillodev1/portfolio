import { describe, expect, it } from 'vitest';
import { splitHeading } from '../../src/lib/heading';

describe('splitHeading', () => {
  it('quebra logo depois da primeira vírgula, mantendo a vírgula na primeira parte', () => {
    expect(splitHeading('Gabriel Portillo, desenvolvedor back-end .NET')).toEqual([
      'Gabriel Portillo,',
      'desenvolvedor back-end .NET',
    ]);
  });

  it('com mais de uma vírgula quebra só na primeira (HERO-04)', () => {
    expect(splitHeading('A, B, C')).toEqual(['A,', 'B, C']);
  });

  it('sem vírgula devolve o texto inteiro, sem quebra (HERO-04)', () => {
    expect(splitHeading('Gabriel Portillo desenvolvedor back-end .NET')).toEqual([
      'Gabriel Portillo desenvolvedor back-end .NET',
    ]);
  });

  it('com vírgula no fim devolve o texto inteiro, sem segunda linha vazia (HERO-04)', () => {
    expect(splitHeading('Gabriel Portillo,')).toEqual(['Gabriel Portillo,']);
  });
});
