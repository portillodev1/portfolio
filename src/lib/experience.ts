// Regras da seção Experiência (spec F4): ordem das entregas, número de ordem e datas do período.

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const DATE = new RegExp(`\\b(${MONTHS.join('|')}) (\\d{4})\\b`, 'g');

export type PeriodPart = { text: string; datetime?: string };

/**
 * Divide o período em pedaços. Cada data "mmm aaaa" ganha `datetime` "AAAA-MM" (para o
 * `<time>`); o resto fica como texto.
 */
export function periodParts(period: string): PeriodPart[] {
  const parts: PeriodPart[] = [];
  let last = 0;
  for (const match of period.matchAll(DATE)) {
    const [text, month, year] = match;
    if (match.index > last) parts.push({ text: period.slice(last, match.index) });
    const number = String(MONTHS.indexOf(month!) + 1).padStart(2, '0');
    parts.push({ text, datetime: `${year}-${number}` });
    last = match.index + text.length;
  }
  if (last < period.length) parts.push({ text: period.slice(last) });
  return parts;
}

/** Entregas com métrica primeiro; dentro de cada grupo, a ordem original. */
export function orderDeliveries<T extends { metrica: string | null }>(items: T[]): T[] {
  return [...items.filter((item) => item.metrica), ...items.filter((item) => !item.metrica)];
}

/** Número de ordem com 2 dígitos a partir do índice (0 → "01"). */
export function orderNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}
