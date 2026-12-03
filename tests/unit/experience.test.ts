import { describe, expect, it } from 'vitest';
import { orderDeliveries, orderNumber, periodParts } from '../../src/lib/experience';

describe('periodParts', () => {
  it('põe cada data "mmm aaaa" num pedaço com datetime AAAA-MM e mantém o texto entre elas (EXP-06)', () => {
    expect(periodParts('jan 2026 – out 2026')).toEqual([
      { text: 'jan 2026', datetime: '2026-01' },
      { text: ' – ' },
      { text: 'out 2026', datetime: '2026-10' },
    ]);
  });

  it.each([
    ['jan', '01'],
    ['fev', '02'],
    ['mar', '03'],
    ['abr', '04'],
    ['mai', '05'],
    ['jun', '06'],
    ['jul', '07'],
    ['ago', '08'],
    ['set', '09'],
    ['out', '10'],
    ['nov', '11'],
    ['dez', '12'],
  ])('converte "%s 2024" para o mês %s (EXP-06)', (month, number) => {
    expect(periodParts(`${month} 2024`)).toEqual([
      { text: `${month} 2024`, datetime: `2024-${number}` },
    ]);
  });

  it('deixa como texto o que não segue "mmm aaaa" (EXP-07)', () => {
    expect(periodParts('fev 2022 – atual')).toEqual([
      { text: 'fev 2022', datetime: '2022-02' },
      { text: ' – atual' },
    ]);
    expect(periodParts('desde 2020')).toEqual([{ text: 'desde 2020' }]);
    expect(periodParts('janeiro 2020')).toEqual([{ text: 'janeiro 2020' }]);
  });
});

describe('orderDeliveries', () => {
  it('põe as entregas com métrica primeiro e mantém a ordem do JSON em cada grupo (EXP-12)', () => {
    const items = [
      { id: 'a', metrica: null },
      { id: 'b', metrica: '+30%' },
      { id: 'c', metrica: null },
      { id: 'd', metrica: '−90%' },
    ];
    expect(orderDeliveries(items).map((item) => item.id)).toEqual(['b', 'd', 'a', 'c']);
  });

  it('mantém a ordem quando nenhuma entrega tem métrica (EXP-12)', () => {
    const items = [
      { id: 'a', metrica: null },
      { id: 'b', metrica: null },
    ];
    expect(orderDeliveries(items).map((item) => item.id)).toEqual(['a', 'b']);
  });
});

describe('orderNumber', () => {
  it.each([
    [0, '01'],
    [1, '02'],
    [8, '09'],
    [9, '10'],
  ])('a posição de índice %i vira "%s" (EXP-14)', (index, expected) => {
    expect(orderNumber(index)).toBe(expected);
  });
});
