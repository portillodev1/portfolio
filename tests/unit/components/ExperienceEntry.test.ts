import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ExperienceEntry from '../../../src/components/ExperienceEntry.astro';

async function render(empresa: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(ExperienceEntry, { props: { empresa } });
}

const strip = (html: string) => html.replace(/<[^>]+>/g, '').trim();

/** Elementos `tag` com classes, atributos e texto, na ordem do HTML. */
function elements(html: string, tag: string) {
  return [...html.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`, 'g'))].map(
    ([, attrs, inner]) => ({
      attrs: attrs!,
      classes: (attrs!.match(/class="([^"]*)"/)?.[1] ?? '').split(/\s+/),
      text: strip(inner!),
    }),
  );
}

const entrega = (titulo: string, metrica: string | null) => ({
  metrica,
  titulo,
  problema: null,
  acao: 'Ação.',
  resultado: 'Resultado.',
});

const base = {
  empresa: 'Blip',
  cargo: 'Chatbot Developer Pleno',
  periodo: 'fev 2025 – jan 2026',
  modelo: 'Remoto',
  contexto: 'Back-end e chatbots para a operação OnStar.',
  entregas: [
    entrega('Sem número A', null),
    entrega('Com número', '+30%'),
    entrega('Sem número B', null),
  ],
  tambem: 'Também: APIs em C#.',
};

describe('ExperienceEntry', () => {
  it('é um article com um único título, h3 .t-display-m com a empresa (EXP-03)', async () => {
    const html = await render(base);
    expect(html).toMatch(/^\s*<article\b/);
    expect(html.match(/<h3\b/g)).toHaveLength(1);
    const [h3] = elements(html, 'h3');
    expect(h3!.text).toBe('Blip');
    expect(h3!.classes).toContain('t-display-m');
  });

  it('mostra o cargo em .t-body-m (EXP-04)', async () => {
    const html = await render(base);
    const cargo = elements(html, 'p').find((el) => el.text === base.cargo);
    expect(cargo?.classes).toContain('t-body-m');
  });

  it('mostra "periodo · modelo" em .t-caption (EXP-05)', async () => {
    const html = await render(base);
    const linha = elements(html, 'p').find((el) => el.classes.includes('t-caption'));
    expect(linha?.text).toBe('fev 2025 – jan 2026 · Remoto');
  });

  it('põe cada data do período num <time> com datetime AAAA-MM (EXP-06)', async () => {
    const html = await render(base);
    const times = elements(html, 'time');
    expect(times.map((t) => t.text)).toEqual(['fev 2025', 'jan 2026']);
    expect(times.map((t) => t.attrs.match(/datetime="([^"]*)"/)?.[1])).toEqual([
      '2025-02',
      '2026-01',
    ]);
  });

  it('deixa fora de <time> o que não é data "mmm aaaa" (EXP-07)', async () => {
    const html = await render({ ...base, periodo: 'fev 2022 – atual' });
    expect(elements(html, 'time').map((t) => t.text)).toEqual(['fev 2022']);
    const linha = elements(html, 'p').find((el) => el.classes.includes('t-caption'));
    expect(linha?.text).toBe('fev 2022 – atual · Remoto');
  });

  it('mostra o contexto em .t-body-s quando existe (EXP-08)', async () => {
    const html = await render(base);
    const contexto = elements(html, 'p').find((el) => el.text === base.contexto);
    expect(contexto?.classes).toContain('t-body-s');
  });

  it('não tem elemento de contexto quando contexto é null (EXP-09)', async () => {
    const html = await render({ ...base, contexto: null });
    const beforeList = html.slice(0, html.indexOf('<ul'));
    expect(beforeList).not.toContain('t-body-s');
  });

  it('mostra a linha Também em .t-body-s depois da lista de entregas (EXP-10)', async () => {
    const html = await render(base);
    const tambem = elements(html, 'p').find((el) => el.text === base.tambem);
    expect(tambem?.classes).toContain('t-body-s');
    expect(html.indexOf(base.tambem)).toBeGreaterThan(html.lastIndexOf('</ul>'));
  });

  it('não tem a linha Também quando tambem é null (EXP-11)', async () => {
    const html = await render({ ...base, tambem: null });
    expect(html.slice(html.lastIndexOf('</ul>'))).not.toContain('t-body-s');
  });

  it('lista as entregas num ul, com métrica primeiro e o resto na ordem do JSON (EXP-12)', async () => {
    const html = await render(base);
    expect(html.match(/<ul\b/g)).toHaveLength(1);
    expect(elements(html, 'h4').map((h) => h.text)).toEqual([
      'Com número',
      'Sem número A',
      'Sem número B',
    ]);
    const numbers = elements(html, 'p').filter((el) => el.classes.includes('number'));
    expect(numbers.map((el) => el.text)).toEqual(['+30%', '02', '03']);
  });
});
