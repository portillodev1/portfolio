import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import DeliveryItem from '../../../src/components/DeliveryItem.astro';
import { content } from '../../../src/lib/content';

async function render(props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(DeliveryItem, { props });
}

/** Texto de cada elemento `tag`, na ordem, com a lista de classes dele. */
function elements(html: string, tag: string) {
  return [...html.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`, 'g'))].map(
    ([, attrs, inner]) => ({
      classes: (attrs!.match(/class="([^"]*)"/)?.[1] ?? '').split(/\s+/),
      text: inner!.replace(/<[^>]+>/g, '').trim(),
    }),
  );
}

const { problema, acao, resultado } = content.ui.entrega;
const base = {
  titulo: 'Acabei com as compras em duplicidade',
  problema: 'O gateway nem sempre devolvia o resultado.',
  acao: 'PostgreSQL como fonte da verdade e Redis com TTL.',
  resultado: 'O bug acabou.',
};

describe('DeliveryItem', () => {
  it('é um li (EXP-12)', async () => {
    const html = await render({ entrega: { ...base, metrica: null }, index: 0 });
    expect(html).toMatch(/^\s*<li\b/);
  });

  it('mostra a métrica em .t-metric quando ela existe, sem número de ordem (EXP-13)', async () => {
    const html = await render({ entrega: { ...base, metrica: '+30%' }, index: 0 });
    const metric = elements(html, 'p').find((el) => el.text === '+30%');
    expect(metric?.classes).toContain('t-metric');
    expect(html).not.toContain('>01<');
  });

  it('mostra a posição com 2 dígitos em .t-label quando não há métrica (EXP-14)', async () => {
    const html = await render({ entrega: { ...base, metrica: null }, index: 1 });
    const order = elements(html, 'p').find((el) => el.text === '02');
    expect(order?.classes).toContain('t-label');
    expect(html).not.toContain('t-metric');
  });

  it('tem um único título, h4 .t-heading com o titulo (EXP-15)', async () => {
    const html = await render({ entrega: { ...base, metrica: null }, index: 0 });
    expect(html.match(/<h[1-6]\b/g)).toEqual(['<h4']);
    const [h4] = elements(html, 'h4');
    expect(h4).toEqual({ classes: expect.arrayContaining(['t-heading']), text: base.titulo });
  });

  it('tem um dl com Problema, O que fiz e Resultado, nessa ordem (EXP-16)', async () => {
    const html = await render({ entrega: { ...base, metrica: null }, index: 0 });
    expect(html.match(/<dl\b/g)).toHaveLength(1);
    const dts = elements(html, 'dt');
    const dds = elements(html, 'dd');
    expect(dts.map((el) => el.text)).toEqual([problema, acao, resultado]);
    expect(dds.map((el) => el.text)).toEqual([base.problema, base.acao, base.resultado]);
    for (const dt of dts) expect(dt.classes).toContain('t-label');
    for (const dd of dds) expect(dd.classes).toContain('t-body-m');
  });

  it('não tem o par de Problema quando problema é null (EXP-17)', async () => {
    const html = await render({ entrega: { ...base, metrica: null, problema: null }, index: 0 });
    expect(elements(html, 'dt').map((el) => el.text)).toEqual([acao, resultado]);
    expect(elements(html, 'dd').map((el) => el.text)).toEqual([base.acao, base.resultado]);
  });
});
