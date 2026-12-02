import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Metric from '../../../src/components/Metric.astro';
import { content } from '../../../src/lib/content';

async function render(props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(Metric, { props });
}

describe('Metric', () => {
  it('renderiza um item de lista com valor, descrição e fonte, nessa ordem (HERO-08)', async () => {
    const html = await render({
      valor: '+30%',
      descricao: 'na taxa de compras no primeiro mês',
      fonte: 'Blip',
    });
    expect(html).toMatch(/^\s*<li\b/);
    const valor = html.indexOf('+30%');
    const descricao = html.indexOf('na taxa de compras no primeiro mês');
    const fonte = html.indexOf('Blip');
    expect(valor).toBeGreaterThan(-1);
    expect(descricao).toBeGreaterThan(valor);
    expect(fonte).toBeGreaterThan(descricao);
  });

  it('mantém o sinal de menos U+2212 em "−90%" (HERO-10)', async () => {
    const destaque = content.hero.destaques.find((d) => d.fonte === 'Bellosoft');
    expect(destaque?.valor).toBe('−90%');
    const html = await render({ ...destaque });
    expect(html).toContain('−90%');
    expect(html).not.toContain('-90%');
  });
});
